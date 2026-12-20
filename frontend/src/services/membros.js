// Chamadas à API relacionadas a membros.
import { requisitar } from './api';

export const listarMembros = (filtros) => requisitar('/membros', { parametros: filtros });

export const buscarMembro = (id) => requisitar(`/membros/${id}`);

export const listarProjetosDoMembro = (id) => requisitar(`/membros/${id}/projetos`);

export const criarMembro = (membro) => requisitar('/membros', { metodo: 'POST', corpo: membro });

export const atualizarMembro = (id, membro) =>
  requisitar(`/membros/${id}`, { metodo: 'PUT', corpo: membro });

export const excluirMembro = (id) => requisitar(`/membros/${id}`, { metodo: 'DELETE' });
