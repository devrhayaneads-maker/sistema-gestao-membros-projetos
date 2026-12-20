// Regras de negócio dos projetos.
import { STATUS_PROJETO_ABERTO } from '../constantes.js';
import { ErroApp } from '../errors/ErroApp.js';
import * as membrosRepository from '../repositories/membros.repository.js';
import * as projetosRepository from '../repositories/projetos.repository.js';

export function listar(filtros) {
  return projetosRepository.listar(filtros);
}

export async function buscarPorId(id) {
  const projeto = await projetosRepository.buscarPorId(id);
  if (!projeto) {
    throw ErroApp.naoEncontrado('Projeto não encontrado.');
  }
  return projeto;
}

// Regras do relacionamento: o responsável precisa existir e, se o projeto estiver
// planejado ou em andamento, precisa estar ativo.
async function validarResponsavel({ responsavel_id, status }) {
  const responsavel = await membrosRepository.buscarPorId(responsavel_id);

  if (!responsavel) {
    throw ErroApp.validacao('O membro responsável informado não existe.', {
      responsavel_id: 'Membro não encontrado.',
    });
  }

  const projetoEmAberto = STATUS_PROJETO_ABERTO.includes(status);
  if (projetoEmAberto && responsavel.status === 'inativo') {
    throw ErroApp.conflito('Projetos planejados ou em andamento precisam de um responsável ativo.', {
      responsavel_id: `${responsavel.nome} está com o cadastro inativo.`,
    });
  }
}

export async function criar(dados) {
  await validarResponsavel(dados);
  const id = await projetosRepository.criar(dados);
  return buscarPorId(id);
}

export async function atualizar(id, dados) {
  await buscarPorId(id);
  await validarResponsavel(dados);
  await projetosRepository.atualizar(id, dados);
  return buscarPorId(id);
}

export async function remover(id) {
  await buscarPorId(id);
  await projetosRepository.remover(id);
}
