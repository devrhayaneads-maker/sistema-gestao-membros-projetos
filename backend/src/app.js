import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';
import rotas from './routes/index.js';

const app = express();

app.use(cors({ origin: env.origensPermitidas }));
app.use(express.json());

app.use('/api', rotas);

// Devem ficar por último: tratam as rotas inexistentes e os erros lançados acima.
app.use(rotaNaoEncontrada);
app.use(tratarErros);

// Em hospedagens como a Vercel, a plataforma importa este arquivo e executa o app
// por conta própria; o server.js só é usado quando o servidor é iniciado com o Node.
export default app;
