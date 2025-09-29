
//1 import mongoose
const mongoose = require('mongoose')


//schema creation
const userSchema = new mongoose.Schema({
   username:{
    type:String,
    require:true
   },
   email:{
    type:String,
    require:true
   },
   password:{
    type:String,
    require:true
   }
  
})

//3 model creation/extract same as mongodb collection
const users = mongoose.model('users',userSchema)

module.exports=users