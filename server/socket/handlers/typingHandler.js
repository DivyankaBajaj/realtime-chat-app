module.exports = (io, socket) => {
  socket.on("typing", ({ conversationId }) => {
    socket.to(conversationId).emit("typing", { userId: socket.userId, conversationId });
  });

  socket.on("stopTyping", ({ conversationId }) => {
    socket.to(conversationId).emit("stopTyping", { userId: socket.userId, conversationId });
  });
};