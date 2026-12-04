const { Server } = require("socket.io");
const socketAuth = require("./authSocket");
const messageHandler = require("./handlers/messageHandler");
const typingHandler = require("./handlers/typingHandler");
const presenceHandler = require("./handlers/presenceHandler");

module.exports = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL, credentials: true },
  });

  io.use(socketAuth);

  io.on("connection", (socket) => {
    console.log("User connected:", socket.userId);
    
    presenceHandler(io, socket);
    messageHandler(io, socket);
    typingHandler(io, socket);

    socket.on("disconnect", () => {
      presenceHandler.handleDisconnect(io, socket);
    });
  });
};