import express from 'express';
import UsuarioController from '../controllers/usuarioController.js';

const router = express.Router();

router.get('/usuarios', UsuarioController.listar);
router.post('/usuarios', UsuarioController.criar);

export default router;