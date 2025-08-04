require('dotenv').config()

const express = require('express')
const cors = require('cors')
const route = require('./routes')

require('./databaseconnection')

const eCommerceServer = express()

eCommerceServer.use(cors())
eCommerceServer.use(express.json()) 
eCommerceServer.use(route)

PORT =4000 || process.env.PORT

eCommerceServer.listen(PORT, ()=>{
    console.log(`server running successfully at port number ${PORT}`);
    
})