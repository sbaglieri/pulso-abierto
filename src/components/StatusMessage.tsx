import type { Status } from '../types/crypto';
export default function StatusMessage({ status, count = 0, error, onRetry }: { status: Status; count?: number; error?: string; onRetry?: () => void }) {
  const messages = { initial: 'Todavía no realizaste una consulta.', loading: 'Consultando los precios…', result: `${count} ${count === 1 ? 'criptomoneda encontrada' : 'criptomonedas encontradas'}.`, empty: 'No hay resultados. Probá otra búsqueda o quitá el filtro de favoritas.', error: error || 'No pudimos obtener los precios. Revisá tu conexión.' };
  return <><div className={`status status-${status}`} role={status === 'error' ? 'alert' : 'status'} aria-atomic="true"><span className="status-mark" aria-hidden="true">{status === 'error' ? '!' : status === 'result' ? '✓' : 'i'}</span><p>{messages[status]}</p></div>{status === 'error' && onRetry && <button className="retry-button" onClick={onRetry}>Volver a intentar</button>}</>;
}
