import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { rotaNaoEncontrada, tratarErros } from './middlewares/erros.js';
import rotas from './routes/index.js';

export const app = express();

// Libera o acesso do frontend (que roda em outro endereço) à API.
app.use(cors({ origin: env.origensPermitidas }));
// Converte o corpo das requisições JSON em objeto (req.body).
app.use(express.json());

app.use('/api', rotas);

// Devem ficar por último: tratam as rotas inexistentes e os erros lançados acima.
app.use(rotaNaoEncontrada);
app.use(tratarErros);
