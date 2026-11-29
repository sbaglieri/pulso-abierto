import { errorMessage } from '../utils/errorMessage';
import { useFavoritesStore } from '../stores/favoritesStore';
import { useEffect, useRef, useState } from 'react';
import QueryControls from '../components/QueryControls';
import StatusMessage from '../components/StatusMessage';
import CryptoList from '../components/CryptoList';
import { getPrices } from '../services/cryptoService';
import type { Crypto, Status, Query } from '../types/crypto';
export default function HomePage() {
  const favorites = useFavoritesStore(state => state.favorites);
  const toggleFavorite = useFavoritesStore(state => state.toggleFavorite);
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [status, setStatus] = useState<Status>('initial');
  const [error, setError] = useState('');
  const [query, setQuery] = useState<Query>({ search: '', currency: 'usd', onlyFavorites: false });
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  async function consult(next: Query) {
    controller.current?.abort();
    const request = new AbortController(); controller.current = request;
    setQuery(next); setStatus('loading'); setError('');
    try {
      const data = await getPrices(next.currency, request.signal);
      if (request.signal.aborted) return;
      setCryptos(data); setStatus('result');
    } catch (cause) {
      if (request.signal.aborted) return;
      setError(errorMessage(cause, 'Error al consultar los precios.')); setStatus('error');
    }
  }
  const term = query.search.toLowerCase();
  const visible = cryptos.filter(coin => (coin.name.toLowerCase().includes(term) || coin.symbol.toLowerCase().includes(term)) && (!query.onlyFavorites || favorites.includes(coin.id)));
  const displayStatus = status === 'result' && !visible.length ? 'empty' : status;
  return <><section className="intro" aria-labelledby="page-title"><p className="eyebrow">MERCADOS · CRIPTOMONEDAS</p><h1 id="page-title">Precios en tiempo real</h1><p className="intro-text">Consultá Bitcoin, Ethereum y Solana. Elegí tu moneda y marcá tus favoritas.</p></section><section className="panel" aria-labelledby="consulta-title" aria-busy={status === 'loading'}><div className="panel-heading"><div><p className="eyebrow">CONSULTA PÚBLICA</p><h2 id="consulta-title">Mercado cripto</h2></div><span className="currency-tag">{query.currency.toUpperCase()} · Favoritas: {favorites.length}</span></div><QueryControls onQuery={next => void consult(next)} loading={status === 'loading'} /><StatusMessage status={displayStatus} count={visible.length} error={error} onRetry={() => void consult(query)} />{displayStatus === 'result' && <CryptoList cryptos={visible} currency={query.currency} favorites={favorites} onToggleFavorite={toggleFavorite} />}</section><p className="data-note">Los valores pueden cambiar entre consultas. Fuente: CoinGecko. Las favoritas se conservan al recargar.</p></>;
}
