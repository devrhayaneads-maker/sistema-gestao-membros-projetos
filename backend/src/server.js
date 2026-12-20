import { app } from './app.js';
import { testarConexao } from './config/database.js';
import { env } from './config/env.js';

app.listen(env.porta, async () => {
  console.log(`API disponível em http://localhost:${env.porta}/api`);

  try {
    await testarConexao();
    console.log('Conexão com o MySQL estabelecida.');
  } catch (erro) {
    console.error(`Não foi possível conectar ao MySQL (${erro.code || erro.message}).`);
    console.error('Confira os dados do arquivo .env e execute "npm run db:setup".');
  }
});
