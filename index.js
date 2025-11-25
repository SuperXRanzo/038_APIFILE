const express = require("express");
const connectDatabase = require("./config/db");

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

async function startServer() {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
  });
}

startServer();