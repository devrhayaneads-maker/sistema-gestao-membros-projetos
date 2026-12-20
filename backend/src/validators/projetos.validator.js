import { z } from 'zod';
import { STATUS_PROJETO } from '../constantes.js';
import { buscaSchema } from './comum.validator.js';

// Dados aceitos no cadastro e na edição de um projeto.
// As datas trafegam como texto no formato AAAA-MM-DD, por isso podem ser comparadas diretamente.
export const projetoSchema = z
  .object({
    nome: z
      .string({ error: 'Informe o nome do projeto.' })
      .trim()
      .min(3, 'O nome deve ter pelo menos 3 caracteres.')
      .max(120, 'O nome deve ter no máximo 120 caracteres.'),

    descricao: z
      .string({ error: 'Informe a descrição.' })
      .trim()
      .min(10, 'A descrição deve ter pelo menos 10 caracteres.')
      .max(2000, 'A descrição deve ter no máximo 2000 caracteres.'),

    status: z.enum(STATUS_PROJETO, { error: 'Selecione um status válido.' }),

    data_inicio: z.iso.date({ error: 'Informe uma data de início válida.' }),

    // Opcional: quando não é enviada, fica como null.
    data_termino: z.iso
      .date({ error: 'Informe uma data de término válida.' })
      .nullable()
      .default(null),

    responsavel_id: z.coerce
      .number({ error: 'Selecione o membro responsável.' })
      .int('Selecione o membro responsável.')
      .positive('Selecione o membro responsável.'),
  })
  .refine((projeto) => !projeto.data_termino || projeto.data_termino >= projeto.data_inicio, {
    error: 'A data de término não pode ser anterior à data de início.',
    path: ['data_termino'],
  })
  .refine((projeto) => projeto.status !== 'concluido' || projeto.data_termino, {
    error: 'Informe a data de término de um projeto concluído.',
    path: ['data_termino'],
  });

// Filtros aceitos na listagem: /projetos?status=em_andamento&busca=site
export const filtrosProjetoSchema = z.object({
  status: z.enum(STATUS_PROJETO, { error: 'Status inválido.' }).optional(),
  busca: buscaSchema,
});
