import type { Currency } from '../types/crypto';
export const formatPrice = (price: number, currency: Currency) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: currency.toUpperCase(), maximumFractionDigits: 2 }).format(price);
