import { Router } from 'express';
import * as membrosController from '../controllers/membros.controller.js';
import { validar } from '../middlewares/validar.js';
import { idSchema } from '../validators/comum.validator.js';
import { filtrosMembroSchema, membroSchema } from '../validators/membros.validator.js';

const router = Router();

router.get('/', validar({ query: filtrosMembroSchema }), membrosController.listar);
router.post('/', validar({ body: membroSchema }), membrosController.criar);
router.get('/:id', validar({ params: idSchema }), membrosController.buscar);
router.get('/:id/projetos', validar({ params: idSchema }), membrosController.listarProjetos);
router.put('/:id', validar({ params: idSchema, body: membroSchema }), membrosController.atualizar);
router.delete('/:id', validar({ params: idSchema }), membrosController.remover);

export default router;
