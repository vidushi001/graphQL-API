const mongoose = require('mongoose')


const userDetailsSchema = new mongoose.Schema({
    userId:{type:Number,default:null},
    userName:{type:String,default:null},
    email:{type:String,default:null,unique:true},
    address: {
        city:{type:String,default:null},
        State:{type:String,default:null},
        HouseNo:{type:Number,default:null},
    }
},{collection:'UsersDetails'}
)

module.exports=mongoose.model('userDetailsSchema',userDetailsSchema)

