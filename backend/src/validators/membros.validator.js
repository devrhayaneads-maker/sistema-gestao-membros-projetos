import { z } from 'zod';
import { STATUS_MEMBRO } from '../constantes.js';
import { buscaSchema } from './comum.validator.js';

// Dados aceitos no cadastro e na edição de um membro.
export const membroSchema = z.object({
  nome: z
    .string({ error: 'Informe o nome.' })
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres.')
    .max(120, 'O nome deve ter no máximo 120 caracteres.'),

  email: z
    .string({ error: 'Informe o e-mail.' })
    .trim()
    .toLowerCase()
    .max(160, 'O e-mail deve ter no máximo 160 caracteres.')
    .pipe(z.email({ error: 'Informe um e-mail válido.' })),

  cargo: z
    .string({ error: 'Informe o cargo ou função.' })
    .trim()
    .min(2, 'O cargo deve ter pelo menos 2 caracteres.')
    .max(80, 'O cargo deve ter no máximo 80 caracteres.'),

  status: z.enum(STATUS_MEMBRO, { error: 'Selecione um status válido.' }),
});

// Filtros aceitos na listagem: /membros?status=ativo&busca=ana
export const filtrosMembroSchema = z.object({
  status: z.enum(STATUS_MEMBRO, { error: 'Status inválido.' }).optional(),
  busca: buscaSchema,
});
