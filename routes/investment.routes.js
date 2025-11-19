import { Router } from 'express';
import { getInvestimentos } from '../controllers/investment.controller.js';
const router = Router();
router.get('/:clienteId', getInvestimentos);
export default router;
