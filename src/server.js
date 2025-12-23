import express from "express"
import { userRouter, foodRouter, orderRouter } from "./routes/index.routes.js"
const PORT = process.env.PORT|| 4545

const app = express()
app.use(express.json())
app.use(userRouter)
app.use(foodRouter)
app.use(orderRouter)

app.listen(PORT, ()=> console.log(`server is running in port ${PORT}`));
