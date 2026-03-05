const {getUserData,getUserDetails,getUserDetailsById,createUpdateUser} = require('../../service/user-service');

const resolvers = {
    UserDataDetails:{
        userDetails:async(todo)=>await getUserDetailsById(todo.userId)
    },
    Query : {
        getUserData : async () => {
           return await getUserData();
        },
        getUserDetails : async() => {
            return await getUserDetails();
        },
        getUserDataWithDetails: async() => {
            return await getUserData();
        },

    },

    Mutation : {
        createUser : async(_,{userId,department})=>{
            let result = await createUpdateUser({userId,department});
            return result;
        }

    }


}

module.exports = resolvers;