import { coins } from '../data/coins';
import type { Crypto, Currency } from '../types/crypto';
export async function getPrices(currency: Currency, signal?: AbortSignal): Promise<Crypto[]> {
  const params = new URLSearchParams({ ids: coins.map(coin => coin.id).join(','), vs_currencies: currency });
  const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?${params}`, { signal });
  if (!response.ok) throw new Error(response.status === 429 ? 'CoinGecko alcanzó el límite de consultas. Esperá un momento y reintentá.' : 'No se pudo consultar CoinGecko. Revisá tu conexión y reintentá.');
  const data: Record<string, Partial<Record<Currency, number>>> = await response.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('El servicio devolvió una respuesta inválida.');
  return coins.flatMap(coin => {
    const price = data[coin.id]?.[currency];
    return typeof price === 'number' && Number.isFinite(price) && price >= 0 ? [{ ...coin, price }] : [];
  });
}

