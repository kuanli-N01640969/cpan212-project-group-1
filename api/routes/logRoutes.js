import { Router } from "express";
import { getAllLogs, getLogById, createLog, updateLog, deleteLog } from "../controllers/logController.js";
import { validateLog, validateUpdateLog } from '../middleware/validateLog.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

router.get('/', getAllLogs);

router.get('/:id', getLogById);

router.post('/', requireAuth, validateLog, createLog);

// PUT and DELETE routes for a specific log ID
router.put('/:id', requireAuth, validateUpdateLog, updateLog);
router.delete('/:id', requireAuth, deleteLog);

export default router;