const Message = require("../../models/Message");
const Conversation = require("../../models/Conversation");

module.exports = (io, socket) => {
  socket.on("joinConversation", (conversationId) => {
    socket.join(conversationId);
  });

  socket.on("sendMessage", async (data) => {
    const { conversationId, text, image } = data;
    const message = await Message.create({
      conversation: conversationId,
      sender: socket.userId,
      text,
      image,
      readBy: [socket.userId],
    });
    await Conversation.findByIdAndUpdate(conversationId, { lastMessage: message._id });
    
    const populated = await message.populate("sender", "name avatar");
    io.to(conversationId).emit("newMessage", populated);
  });
};