import mysql from 'mysql2/promise';
import { env } from './env.js';

const configuracao = {
  ...env.banco,
  // Permite escrever os parâmetros das consultas como :nome em vez de ?.
  namedPlaceholders: true,
  // Datas chegam como texto ('AAAA-MM-DD'), sem conversão de fuso horário.
  dateStrings: true,
};

// O pool mantém conexões abertas e as reutiliza entre as requisições.
const pool = env.usarPool
  ? mysql.createPool({ ...configuracao, waitForConnections: true, connectionLimit: 10 })
  : null;

const BANCO_NO_LIMITE_DE_CONEXOES = [
  'ER_USER_LIMIT_REACHED',
  'ER_CON_COUNT_ERROR',
  'ER_TOO_MANY_USER_CONNECTIONS',
];
const TENTATIVAS = 4;

const esperar = (milissegundos) => new Promise((resolver) => setTimeout(resolver, milissegundos));

// Modo sem pool, usado na hospedagem: a plataforma cria várias instâncias da API e o banco
// gratuito aceita poucas conexões ao mesmo tempo, então nenhuma pode ficar aberta sem uso.
// Cada consulta abre a sua conexão e a fecha ao terminar.
async function executarEmConexaoPropria(sql, parametros) {
  for (let tentativa = 1; ; tentativa++) {
    try {
      const conexao = await mysql.createConnection(configuracao);
      try {
        return await conexao.execute(sql, parametros);
      } finally {
        await conexao.end();
      }
    } catch (erro) {
      const bancoLotado = BANCO_NO_LIMITE_DE_CONEXOES.includes(erro.code);
      if (!bancoLotado || tentativa === TENTATIVAS) {
        throw erro;
      }
      // O limite costuma liberar em instantes: espera um pouco e tenta de novo.
      await esperar(200 * tentativa);
    }
  }
}

// Executa uma consulta e devolve [resultado, campos], no mesmo formato do mysql2.
export function executar(sql, parametros) {
  return pool ? pool.execute(sql, parametros) : executarEmConexaoPropria(sql, parametros);
}

export async function testarConexao() {
  await executar('SELECT 1');
}
