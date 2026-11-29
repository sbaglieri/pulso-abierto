import CryptoCard from './CryptoCard';
import type { Crypto, Currency } from '../types/crypto';
export default function CryptoList({ cryptos, currency, favorites, onToggleFavorite }: { cryptos: Crypto[]; currency: Currency; favorites: string[]; onToggleFavorite: (id: string) => void }) {
  return <section className="results" aria-labelledby="results-title"><div className="results-heading"><h2 id="results-title">Precios consultados</h2><span className="updated-label">{currency.toUpperCase()} por unidad</span></div><ul className="price-list">{cryptos.map(crypto => <CryptoCard key={crypto.id} crypto={crypto} currency={currency} favorite={favorites.includes(crypto.id)} onToggleFavorite={onToggleFavorite} />)}</ul></section>;
}
