const onlineUsers = new Map();

module.exports = (io, socket) => {
  onlineUsers.set(socket.userId, socket.id);
  io.emit("getOnlineUsers", Array.from(onlineUsers.keys()));

  socket.handleDisconnect = () => {
    onlineUsers.delete(socket.userId);
    io.emit("getOnlineUsers", Array.from(onlineUsers.keys()));
  };
};