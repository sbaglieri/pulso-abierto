export type Currency = 'usd' | 'eur' | 'ars';
export type Status = 'initial' | 'loading' | 'result' | 'empty' | 'error';
export interface Coin { id: string; name: string; symbol: string; description: string }
export interface Crypto extends Coin { price: number }
export interface Query { search: string; currency: Currency; onlyFavorites: boolean }
