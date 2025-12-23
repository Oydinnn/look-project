import {read} from '../utils/file.system.js'
const GET = (req, res) =>{
  const foods = read('foods')

  res.status(200).json({
    status: 200,
    message: 'OK',
    data: foods
  })
}

export default{ 
  GET,
}