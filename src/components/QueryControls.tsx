import { useState } from 'react';
import type { FormEvent } from 'react';
import { querySchema } from '../schemas/querySchema';
import type { Query } from '../types/crypto';
export default function QueryControls({ onQuery, loading }: { onQuery: (query: Query) => void; loading: boolean }) {
  const [search, setSearch] = useState('');
  const [currency, setCurrency] = useState('usd');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = querySchema.safeParse({ search, currency, onlyFavorites });
    if (!result.success) {
      const next: Record<string, string> = {};
      result.error.issues.forEach(issue => { const field = String(issue.path[0]); next[field] = field === 'currency' ? 'Seleccioná USD, EUR o ARS.' : issue.message; });
      setErrors(next); return;
    }
    setErrors({}); onQuery(result.data);
  }
  return <form onSubmit={submit} noValidate>
    <div className="query-fields">
      <div className="field"><label htmlFor="search">Criptomoneda</label><input id="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Ej.: Bitcoin o BTC" aria-invalid={!!errors.search} aria-describedby={errors.search ? 'search-help search-error' : 'search-help'} /><small id="search-help">Dejá vacío para consultar todas.</small>{errors.search && <p className="field-error" id="search-error" role="alert">{errors.search}</p>}</div>
      <div className="field"><label htmlFor="currency">Moneda de cotización</label><select id="currency" value={currency} onChange={event => setCurrency(event.target.value)} aria-invalid={!!errors.currency} aria-describedby={errors.currency ? 'currency-error' : undefined}><option value="usd">USD · Dólares</option><option value="eur">EUR · Euros</option><option value="ars">ARS · Pesos argentinos</option></select>{errors.currency && <p className="field-error" id="currency-error" role="alert">{errors.currency}</p>}</div>
    </div>
    <label className="checkbox-label"><input type="checkbox" checked={onlyFavorites} onChange={event => setOnlyFavorites(event.target.checked)} /> Mostrar solo favoritas</label>
    <button className="primary-button" disabled={loading}>{loading ? 'Consultando…' : 'Consultar precios'}</button>
  </form>;
}
