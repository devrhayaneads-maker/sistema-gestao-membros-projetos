// Prepara o banco de dados a partir dos arquivos .sql da pasta "database".
//   npm run db:setup -> cria o banco (se não existir) e as tabelas
//   npm run db:seed  -> faz o mesmo e insere os dados iniciais, se o banco estiver vazio
import { readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
import { env } from '../src/config/env.js';

const pastaSql = new URL('../database/', import.meta.url);
const lerSql = (arquivo) => readFile(new URL(arquivo, pastaSql), 'utf8');

async function criarBanco(conexao, nome) {
  try {
    await conexao.query(
      `CREATE DATABASE IF NOT EXISTS \`${nome}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
  } catch (erro) {
    // Em bancos hospedados o usuário nem sempre pode criar bancos; nesse caso usamos o que já existe.
    console.warn(`Aviso: não foi possível criar o banco "${nome}" (${erro.message}).`);
  }
  await conexao.query(`USE \`${nome}\``);
}

async function inserirDadosIniciais(conexao) {
  const [[{ total }]] = await conexao.query('SELECT COUNT(*) AS total FROM membros');
  if (total > 0) {
    console.log('O banco já possui membros cadastrados: os dados iniciais não foram inseridos.');
    return;
  }
  await conexao.query(await lerSql('seed.sql'));
  console.log('Dados iniciais inseridos.');
}

async function configurarBanco() {
  const { database, ...acesso } = env.banco;
  // multipleStatements permite executar o arquivo .sql inteiro de uma vez.
  const conexao = await mysql.createConnection({ ...acesso, multipleStatements: true });

  try {
    await criarBanco(conexao, database);
    await conexao.query(await lerSql('schema.sql'));
    console.log(`Banco "${database}" pronto, com as tabelas "membros" e "projetos".`);

    if (process.argv.includes('--seed')) {
      await inserirDadosIniciais(conexao);
    }
  } finally {
    await conexao.end();
  }
}

configurarBanco().catch((erro) => {
  console.error(`Falha ao configurar o banco: ${erro.message || erro.code}`);
  process.exit(1);
});
