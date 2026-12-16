const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { registerSocketHandlers } = require("./socketHandlers");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));
app.use("/assets", express.static("../assets"));

registerSocketHandlers(io);

server.listen(3000, () => {
  console.log("Serveren koerer paa http://localhost:3000");
});