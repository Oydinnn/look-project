import {read, write} from '../utils/file.system.js'
const GET = (req, res) =>{
  const users = read('users')

  res.status(200).json({
    status: 200,
    message: "OK",
    data: users
  })
}

const POST = (req, res) =>{
  const {name, phone} = req.body
  if(!name){
    return res.status(400).json({
      status: 400,
      message: "Name is required"
    })
  }else if(!phone){
    return res.status(400).json({
      status: 400,
      message: "Phone is required"
    })
  }

  let users = read('users')
  const newUser = {
    id: users.length ? users[users.length -1].id + 1 : 1,
    name,
    phone
  }

  users.push(newUser)
  write("users", users)
  res.status(201).json({
    status: 201,
    message: "new user created"
  })
}

export default {
  GET,
  POST
}