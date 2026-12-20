import mysql from 'mysql2/promise';
import { env } from './env.js';

// Pool de conexões compartilhado por toda a aplicação.
export const pool = mysql.createPool({
  ...env.banco,
  waitForConnections: true,
  connectionLimit: 10,
  // Permite escrever os parâmetros das consultas como :nome em vez de ?.
  namedPlaceholders: true,
  // Datas chegam como texto ('AAAA-MM-DD'), sem conversão de fuso horário.
  dateStrings: true,
});

export async function testarConexao() {
  await pool.query('SELECT 1');
}
