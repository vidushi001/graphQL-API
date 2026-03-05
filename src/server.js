require("dotenv").config();
const { app, startApolloServer } = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 6000;

(async () => {
  await connectDB();
  await startApolloServer();

  app.listen(PORT, () =>
    console.log(`🚀 Server running at http://localhost:${PORT}/graphql`)
  );
})();