// Regras de negócio dos membros.
import { STATUS_PROJETO_ABERTO } from '../constantes.js';
import { ErroApp } from '../errors/ErroApp.js';
import * as membrosRepository from '../repositories/membros.repository.js';
import * as projetosRepository from '../repositories/projetos.repository.js';

const contarProjetos = (total) => `${total} ${total === 1 ? 'projeto' : 'projetos'}`;

export function listar(filtros) {
  return membrosRepository.listar(filtros);
}

export async function buscarPorId(id) {
  const membro = await membrosRepository.buscarPorId(id);
  if (!membro) {
    throw ErroApp.naoEncontrado('Membro não encontrado.');
  }
  return membro;
}

// Relacionamento: projetos pelos quais o membro é responsável.
export async function listarProjetos(id) {
  await buscarPorId(id);
  return projetosRepository.listar({ responsavelId: id });
}

// Regra: dois membros não podem ter o mesmo e-mail.
async function garantirEmailDisponivel(email, idDoProprioMembro) {
  const existente = await membrosRepository.buscarPorEmail(email);
  if (existente && existente.id !== idDoProprioMembro) {
    throw ErroApp.conflito('Já existe um membro cadastrado com este e-mail.', {
      email: 'Este e-mail já está em uso.',
    });
  }
}

// Regra: projetos planejados ou em andamento precisam de um responsável ativo,
// então o membro só pode ser inativado depois de transferir esses projetos.
async function garantirSemProjetosAbertos(id) {
  const projetos = await projetosRepository.listar({ responsavelId: id });
  const abertos = projetos.filter((projeto) => STATUS_PROJETO_ABERTO.includes(projeto.status));

  if (abertos.length > 0) {
    throw ErroApp.conflito(
      `Este membro é responsável por ${contarProjetos(abertos.length)} em aberto. ` +
        'Defina outro responsável antes de inativá-lo.',
      { status: 'Há projetos em aberto sob responsabilidade deste membro.' },
    );
  }
}

export async function criar(dados) {
  await garantirEmailDisponivel(dados.email);
  const id = await membrosRepository.criar(dados);
  return buscarPorId(id);
}

export async function atualizar(id, dados) {
  const membroAtual = await buscarPorId(id);
  await garantirEmailDisponivel(dados.email, id);

  const estaSendoInativado = membroAtual.status === 'ativo' && dados.status === 'inativo';
  if (estaSendoInativado) {
    await garantirSemProjetosAbertos(id);
  }

  await membrosRepository.atualizar(id, dados);
  return buscarPorId(id);
}

export async function remover(id) {
  const membro = await buscarPorId(id);

  // Regra: todo projeto precisa de um responsável, então o membro não pode ser
  // excluído enquanto houver projetos vinculados a ele.
  if (membro.total_projetos > 0) {
    throw ErroApp.conflito(
      `Este membro é responsável por ${contarProjetos(membro.total_projetos)}. ` +
        'Defina outro responsável ou exclua os projetos antes de excluí-lo.',
    );
  }

  await membrosRepository.remover(id);
}
