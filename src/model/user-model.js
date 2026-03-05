const mongoose = require('mongoose')

const userModelSchema = new mongoose.Schema({
    userId:{type:Number,default:null},
    department:{type:String,default:null},
    companyName:{type:String,default:null},
    companyAddress:{type:String,default:null},
},{collection:'Users'}
)

module.exports=mongoose.model('userModel',userModelSchema)

