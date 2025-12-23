import { Router } from "express";
import ordersControllers from '../controllers/orders.controller.js'

const router = Router()

router
  .get('/orders/:userId', ordersControllers.GET)

export default router