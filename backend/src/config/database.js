import mysql from 'mysql2/promise';
import { env } from './env.js';

export const pool = mysql.createPool({
  ...env.banco,
  waitForConnections: true,
  connectionLimit: env.limiteDeConexoes,
  // Fecha conexões paradas há 10 segundos, para não ocupar à toa o limite do banco hospedado.
  idleTimeout: 10_000,
  // Permite escrever os parâmetros das consultas como :nome em vez de ?.
  namedPlaceholders: true,
  // Datas chegam como texto ('AAAA-MM-DD'), sem conversão de fuso horário.
  dateStrings: true,
});

export async function testarConexao() {
  await pool.query('SELECT 1');
}
