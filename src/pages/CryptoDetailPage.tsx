import { errorMessage } from '../utils/errorMessage';
import { useFavoritesStore } from '../stores/favoritesStore';
import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { coins } from '../data/coins';
import { getPrices } from '../services/cryptoService';
import { formatPrice } from '../utils/formatPrice';
import StatusMessage from '../components/StatusMessage';
import type { Crypto, Currency, Status } from '../types/crypto';
export default function CryptoDetailPage() {
  const { id } = useParams();
  const favorite = useFavoritesStore(state => !!id && state.favorites.includes(id));
  const toggleFavorite = useFavoritesStore(state => state.toggleFavorite); const [params] = useSearchParams();
  const selected = params.get('moneda');
  const currency: Currency = selected === 'eur' || selected === 'ars' ? selected : 'usd';
  const coin = coins.find(item => item.id === id);
  const [crypto, setCrypto] = useState<Crypto | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState(''); const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!coin) return;
    const controller = new AbortController(); setStatus('loading'); setCrypto(null);
    getPrices(currency, controller.signal).then(data => {
      if (controller.signal.aborted) return;
      const found = data.find(item => item.id === id); setCrypto(found || null); setStatus(found ? 'result' : 'empty');
    }).catch(cause => {
      if (controller.signal.aborted) return;
      setError(errorMessage(cause, 'No se pudo cargar el detalle.')); setStatus('error');
    });
    return () => controller.abort();
  }, [id, currency, attempt, coin]);
  if (!coin) return <section className="panel"><h1>Criptomoneda no encontrada</h1><p>El identificador no corresponde a una criptomoneda admitida.</p><Link to="/">Volver a la consulta</Link></section>;
  return <section className="panel" aria-labelledby="detail-title"><p className="eyebrow">DETALLE · {coin.symbol}</p><h1 id="detail-title">{coin.name}</h1><p className="detail-description">{coin.description}</p><button className="favorite-button" aria-pressed={favorite} aria-label={`${favorite ? 'Quitar' : 'Marcar'} ${coin.name} ${favorite ? 'de favoritas' : 'como favorita'}`} onClick={() => toggleFavorite(coin.id)}>{favorite ? 'Favorita' : 'Marcar favorita'}</button><StatusMessage status={status} count={crypto ? 1 : 0} error={error} onRetry={() => setAttempt(previous => previous + 1)} />{status === 'result' && crypto && <div className="detail-price"><p>Precio actual en {currency.toUpperCase()}</p><p className="coin-price">{formatPrice(crypto.price, currency)}</p></div>}{status === 'empty' && <p>CoinGecko no devolvió un precio para esta criptomoneda.</p>}<Link className="back-link" to="/">Volver a la consulta</Link></section>;
}
