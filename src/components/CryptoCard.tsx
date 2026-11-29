import { Link } from 'react-router-dom';
import type { Crypto, Currency } from '../types/crypto';
import { formatPrice } from '../utils/formatPrice';
export interface CardProps { crypto: Crypto; currency: Currency; favorite: boolean; onToggleFavorite: (id: string) => void }
export default function CryptoCard({ crypto, currency, favorite, onToggleFavorite }: CardProps) {
  return <li className="price-card"><div className="coin-identity"><span className="coin-name">{crypto.name}</span><span className="coin-symbol">{crypto.symbol}</span></div><p className="coin-price">{formatPrice(crypto.price, currency)}</p><button className="favorite-button" aria-pressed={favorite} aria-label={`${favorite ? 'Quitar' : 'Marcar'} ${crypto.name} ${favorite ? 'de favoritas' : 'como favorita'}`} onClick={() => onToggleFavorite(crypto.id)}>{favorite ? 'Favorita' : 'Marcar favorita'}</button><Link to={`/criptomonedas/${crypto.id}?moneda=${currency}`}>Ver detalle<span className="visually-hidden"> de {crypto.name}</span></Link></li>;
}
