import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';
import rotas from './routes/index.js';

const app = express();

// O helmet acrescenta cabeçalhos de segurança às respostas e remove o X-Powered-By.
// Como a API é consumida por outro domínio (o frontend), os recursos são liberados para cross-origin.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

// Só o endereço do frontend pode chamar a API a partir de um navegador.
app.use(cors({ origin: env.origensPermitidas, methods: ['GET', 'POST', 'PUT', 'DELETE'] }));

// Nenhum cadastro legítimo chega perto de 20 KB; corpos maiores são recusados.
app.use(express.json({ limit: '20kb' }));

app.use('/api', rotas);

// Devem ficar por último: tratam as rotas inexistentes e os erros lançados acima.
app.use(rotaNaoEncontrada);
app.use(tratarErros);

// Em hospedagens como a Vercel, a plataforma importa este arquivo e executa o app
// por conta própria; o server.js só é usado quando o servidor é iniciado com o Node.
export default app;
