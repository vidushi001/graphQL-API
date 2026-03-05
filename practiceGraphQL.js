// const express = require('express');
// const { ApolloServer } = require('@apollo/server');
// const { expressMiddleware } = require('@apollo/server/express4');
// const cors = require('cors');
// const axios = require('axios');
// const app = express();

// const typeDefs = `
//   type todos {
//    userId: ID!
//     id: ID!
//     title: String!
//     completed: Boolean,
//     userData:user
  
//   }
//     type AddressObj {
//     street: String!
//     suite: String!
//     city: String!
//     }

//     type user {
//     id: ID!
//     name: String!
//     username: String!
//     email: String!
//     address:AddressObj
//     }


//   type Query {
//     getTodos: [todos],
//     getUsers:[user]
//   }
// `;

// const resolvers = {
//     todos:{
//         userData:async(todo)=>(await axios.get(`https://jsonplaceholder.typicode.com/users/${todo.userId}`)).data
//     }, 
//   Query: {
//     getTodos: async() => (await axios.get('https://jsonplaceholder.typicode.com/todos')).data,
//     getUsers:async()=>(await axios.get('https://jsonplaceholder.typicode.com/users')).data,
//   }
// };

// async function start() {
//   const server = new ApolloServer({
//     typeDefs,
//     resolvers
//   });

//   await server.start();

//   app.use(
//     '/graphql',
//     cors(),
//     express.json(),
//     expressMiddleware(server)
//   );

//   app.listen(4000, () =>
//     console.log('🚀 GraphQL running at http://localhost:4000/graphql')
//   );
// }

// start();
