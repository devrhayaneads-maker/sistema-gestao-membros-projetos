// Chamadas à API relacionadas a projetos.
import { requisitar } from './api';

export const listarProjetos = (filtros) => requisitar('/projetos', { parametros: filtros });

export const buscarProjeto = (id) => requisitar(`/projetos/${id}`);

export const criarProjeto = (projeto) =>
  requisitar('/projetos', { metodo: 'POST', corpo: projeto });

export const atualizarProjeto = (id, projeto) =>
  requisitar(`/projetos/${id}`, { metodo: 'PUT', corpo: projeto });

export const excluirProjeto = (id) => requisitar(`/projetos/${id}`, { metodo: 'DELETE' });
