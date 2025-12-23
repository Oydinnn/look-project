import {read, write} from '../utils/file.system.js'
const GET = (req, res) =>{
  const {userId} = req.params
  const orders = read('orders')
  const foods = read('foods')


  const userOrders = orders.filter(order => {

    if(order.userId === +userId){
      order.food = foods.find(food => food.id == order.foodId)
      delete order.foodId
      return order
    }
  })
  
  res.status(200).json({
    status: 200,
    message: "OK",
    data: userOrders
  })
}

export default {
  GET
}