import type { Coin } from '../types/crypto';
export const coins: Coin[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', description: 'Bitcoin permite transferir valor mediante una red pública descentralizada.' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', description: 'Ethereum permite ejecutar contratos inteligentes y aplicaciones. Ether es su moneda nativa.' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', description: 'Solana es una red blockchain para transacciones y aplicaciones. SOL es su moneda nativa.' },
];
