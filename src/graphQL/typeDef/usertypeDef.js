const typeDefs=`
type User {
    userId:ID
    department:String
}


type Address {
    city:String!
    State:String!
    HouseNo:ID!
}
type UserDetails {
    userId:ID!
    userName : String!
    email : String!
    address : Address
} 

type UserDataDetails  {
    userId:ID
    department:String,
    userDetails : UserDetails
}
    
type Query {
 getUserData:[User]
 getUserDetails:[UserDetails]
 getUserDataWithDetails:[UserDataDetails]
}

type Mutation {
 createUser(userId:ID,department:String):User
}


`

module.exports = typeDefs