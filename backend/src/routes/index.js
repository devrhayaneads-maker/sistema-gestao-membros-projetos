import { Router } from 'express';
import { testarConexao } from '../config/database.js';
import membrosRoutes from './membros.routes.js';
import projetosRoutes from './projetos.routes.js';

const router = Router();

// Verificação rápida: confirma que a API está no ar e consegue acessar o banco.
router.get('/health', async (req, res) => {
  await testarConexao();
  res.json({ status: 'ok' });
});

router.use('/membros', membrosRoutes);
router.use('/projetos', projetosRoutes);

export default router;
