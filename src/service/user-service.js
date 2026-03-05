const userModel =  require('../model/user-model');
const userDetails = require('../model/user-details');

module.exports = {
    async getUserData(){
        console.log("user service")
        let userData = await userModel.find().lean().exec();
        return userData;
    },

     async getUserDetails(){
        console.log("user details")
        let userDetailsData = await userDetails.find().lean().exec();
        console.log(userDetailsData)
        return userDetailsData;
    },

    async getUserDetailsById(userId){
        console.log("user details by id")
        let userDetailsData = await userDetails.findOne({"userId":userId}).exec();
        console.log(userDetailsData)
        return userDetailsData;
    },

    async createUpdateUser(userdata){
        await userModel.insertMany([userdata]);
        return true;
    }
}