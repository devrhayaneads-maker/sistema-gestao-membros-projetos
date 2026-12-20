import { Router } from 'express';
import * as projetosController from '../controllers/projetos.controller.js';
import { validar } from '../middlewares/validar.js';
import { idSchema } from '../validators/comum.validator.js';
import { filtrosProjetoSchema, projetoSchema } from '../validators/projetos.validator.js';

const router = Router();

router.get('/', validar({ query: filtrosProjetoSchema }), projetosController.listar);
router.post('/', validar({ body: projetoSchema }), projetosController.criar);
router.get('/:id', validar({ params: idSchema }), projetosController.buscar);
router.put('/:id', validar({ params: idSchema, body: projetoSchema }), projetosController.atualizar);
router.delete('/:id', validar({ params: idSchema }), projetosController.remover);

export default router;
