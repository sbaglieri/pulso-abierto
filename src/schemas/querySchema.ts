import { z } from 'zod';
export const querySchema = z.object({
  search: z.string().trim().refine(value => !value || value.length >= 2, 'Ingresá al menos 2 caracteres o dejá vacío para consultar todas.'),
  currency: z.enum(['usd', 'eur', 'ars']),
  onlyFavorites: z.boolean(),
});
