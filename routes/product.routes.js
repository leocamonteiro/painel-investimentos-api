import { Router } from 'express';
import { getProdutos, getProdutosPorPerfil } from '../controllers/product.controller.js';

const router = Router();

// Retorna todos os produtos
router.get('/', getProdutos);

// Retorna produtos recomendados por perfil
router.get('/:perfil', getProdutosPorPerfil);

export default router;