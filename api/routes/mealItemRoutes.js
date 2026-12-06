import { Router } from "express";
import { getMealById, updateMeal, deleteMeal } from "../controllers/mealController.js";
import { validateUpdateMeal } from "../middleware/validateMeal.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

// Mounted at /api/meals in src/app.js
router.get('/:id', getMealById);
router.put('/:id', requireAuth, validateUpdateMeal, updateMeal);
router.delete('/:id', requireAuth, deleteMeal);

export default router;
