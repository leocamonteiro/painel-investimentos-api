// routes/profile.routes.js
import { Router } from 'express';
import { getPerfil, getTodosPerfis } from '../controllers/profile.controller.js';

const router = Router();
router.get('/', getTodosPerfis); // <-- Aqui está a rota para todos os perfis
router.get('/:clienteId', getPerfil);

export default router;