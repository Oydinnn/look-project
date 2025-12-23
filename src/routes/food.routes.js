import { Router } from "express";
import foodsControllers from '../controllers/foods.controller.js'
const router = Router()

router
  .get('/foods', foodsControllers.GET)

export default router