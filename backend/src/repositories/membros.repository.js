// Acesso à tabela "membros". Somente este arquivo conhece o SQL dos membros.
import { pool } from '../config/database.js';
import { contem, where } from './sql.js';

// Cada membro é devolvido com a quantidade de projetos pelos quais é responsável.
const SELECT_MEMBRO = `
  SELECT m.id, m.nome, m.email, m.cargo, m.status, COUNT(p.id) AS total_projetos
  FROM membros m
  LEFT JOIN projetos p ON p.responsavel_id = m.id`;

export async function listar({ status, busca } = {}) {
  const condicoes = [];
  const parametros = {};

  if (status) {
    condicoes.push('m.status = :status');
    parametros.status = status;
  }
  if (busca) {
    condicoes.push('(m.nome LIKE :busca OR m.email LIKE :busca OR m.cargo LIKE :busca)');
    parametros.busca = contem(busca);
  }

  const [membros] = await pool.execute(
    `${SELECT_MEMBRO} ${where(condicoes)} GROUP BY m.id ORDER BY m.nome`,
    parametros,
  );
  return membros;
}

export async function buscarPorId(id) {
  const [membros] = await pool.execute(`${SELECT_MEMBRO} WHERE m.id = :id GROUP BY m.id`, { id });
  return membros[0] ?? null;
}

export async function buscarPorEmail(email) {
  const [membros] = await pool.execute('SELECT id FROM membros WHERE email = :email', { email });
  return membros[0] ?? null;
}

export async function criar({ nome, email, cargo, status }) {
  const [resultado] = await pool.execute(
    'INSERT INTO membros (nome, email, cargo, status) VALUES (:nome, :email, :cargo, :status)',
    { nome, email, cargo, status },
  );
  return resultado.insertId;
}

export async function atualizar(id, { nome, email, cargo, status }) {
  await pool.execute(
    `UPDATE membros
     SET nome = :nome, email = :email, cargo = :cargo, status = :status
     WHERE id = :id`,
    { id, nome, email, cargo, status },
  );
}

export async function remover(id) {
  await pool.execute('DELETE FROM membros WHERE id = :id', { id });
}
