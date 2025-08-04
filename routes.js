const express = require('express')
const userController = require('./controller/userController')

const route = new express.Router()
//path for register
route.post('/register', userController.registerController)
//path for login
route.post('/login',userController.loginController)

module.exports = route