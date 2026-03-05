const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const cors = require('cors');
const app = express();
const {typeDefs,resolvers} = require('./graphQL/index')

const startApolloServer=async() =>{
  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server)
  );
}

module.exports = {app,startApolloServer}

