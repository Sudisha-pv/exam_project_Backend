require('dotenv').config() 

const cors = require('cors')

const db=require('./db/connection')

const router = require('./Routes/router')

const express = require('express')

const server = express()

server.use(cors())
server.use(express.json())

server.use(router)

const PORT = 4000 || process.env.PORT
//5 server run
server.listen(PORT,()=>{
   console.log("serverApp running on port" + PORT);
   
})


server.get('/',(req,res)=>{
   res.send("welcome to project ")
})

