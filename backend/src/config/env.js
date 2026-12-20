import 'dotenv/config';

const origens = process.env.CORS_ORIGIN || 'http://localhost:3000';

// Bancos hospedados exigem conexão segura (DB_SSL=true). No ambiente local, sem SSL,
// o MySQL 8 precisa enviar a sua chave pública para conferir a senha do usuário.
const usarSsl = process.env.DB_SSL === 'true';

export const env = {
  porta: Number(process.env.PORT) || 3333,
  origensPermitidas: origens.split(',').map((origem) => origem.trim()),
  // Bancos gratuitos aceitam poucas conexões simultâneas; em produção o limite é menor.
  limiteDeConexoes: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  banco: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'proton_gestao',
    ssl: usarSsl ? { rejectUnauthorized: true } : undefined,
    allowPublicKeyRetrieval: !usarSsl,
  },
};
