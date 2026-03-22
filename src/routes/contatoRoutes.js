import express from 'express';
import { criar, listar, atualizar, deletar } from '../controllers/contatoController.js';
import auth from '../middlewares/authMiddleware.js';

const router = express.Router();
router.post('/', auth, criar);
router.get('/', auth, listar);
router.put('/:id', auth, atualizar);
router.delete('/:id', auth, deletar);

export default router;