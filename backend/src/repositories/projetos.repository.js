// Acesso à tabela "projetos". Somente este arquivo conhece o SQL dos projetos.
import { pool } from '../config/database.js';
import { contem, where } from './sql.js';

// O INNER JOIN traz, junto de cada projeto, os dados do membro responsável.
const SELECT_PROJETO = `
  SELECT p.id, p.nome, p.descricao, p.status, p.data_inicio, p.data_termino, p.responsavel_id,
         m.nome AS responsavel_nome, m.email AS responsavel_email,
         m.cargo AS responsavel_cargo, m.status AS responsavel_status
  FROM projetos p
  INNER JOIN membros m ON m.id = p.responsavel_id`;

// Converte a linha "plana" do banco em um projeto com o objeto "responsavel" aninhado.
function montarProjeto(linha) {
  const {
    responsavel_nome,
    responsavel_email,
    responsavel_cargo,
    responsavel_status,
    ...projeto
  } = linha;

  return {
    ...projeto,
    responsavel: {
      id: linha.responsavel_id,
      nome: responsavel_nome,
      email: responsavel_email,
      cargo: responsavel_cargo,
      status: responsavel_status,
    },
  };
}

export async function listar({ status, busca, responsavelId } = {}) {
  const condicoes = [];
  const parametros = {};

  if (status) {
    condicoes.push('p.status = :status');
    parametros.status = status;
  }
  if (busca) {
    condicoes.push('(p.nome LIKE :busca OR p.descricao LIKE :busca OR m.nome LIKE :busca)');
    parametros.busca = contem(busca);
  }
  if (responsavelId) {
    condicoes.push('p.responsavel_id = :responsavelId');
    parametros.responsavelId = responsavelId;
  }

  const [linhas] = await pool.execute(
    `${SELECT_PROJETO} ${where(condicoes)} ORDER BY p.data_inicio DESC, p.nome`,
    parametros,
  );
  return linhas.map(montarProjeto);
}

export async function buscarPorId(id) {
  const [linhas] = await pool.execute(`${SELECT_PROJETO} WHERE p.id = :id`, { id });
  return linhas[0] ? montarProjeto(linhas[0]) : null;
}

export async function criar({ nome, descricao, status, data_inicio, data_termino, responsavel_id }) {
  const [resultado] = await pool.execute(
    `INSERT INTO projetos (nome, descricao, status, data_inicio, data_termino, responsavel_id)
     VALUES (:nome, :descricao, :status, :data_inicio, :data_termino, :responsavel_id)`,
    { nome, descricao, status, data_inicio, data_termino, responsavel_id },
  );
  return resultado.insertId;
}

export async function atualizar(
  id,
  { nome, descricao, status, data_inicio, data_termino, responsavel_id },
) {
  await pool.execute(
    `UPDATE projetos
     SET nome = :nome, descricao = :descricao, status = :status,
         data_inicio = :data_inicio, data_termino = :data_termino,
         responsavel_id = :responsavel_id
     WHERE id = :id`,
    { id, nome, descricao, status, data_inicio, data_termino, responsavel_id },
  );
}

export async function remover(id) {
  await pool.execute('DELETE FROM projetos WHERE id = :id', { id });
}
