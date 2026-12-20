import { z } from 'zod';

// Parâmetro :id das rotas. Chega como texto na URL e é convertido para número.
export const idSchema = z.object({
  id: z.coerce
    .number({ error: 'Identificador inválido.' })
    .int('Identificador inválido.')
    .positive('Identificador inválido.'),
});

// Texto usado nos filtros de busca das listagens.
export const buscaSchema = z
  .string()
  .trim()
  .max(100, 'A busca deve ter no máximo 100 caracteres.')
  .optional();
