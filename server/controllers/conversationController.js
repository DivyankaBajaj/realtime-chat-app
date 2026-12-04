const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

exports.getConversations = async (req, res) => {
  const conversations = await Conversation.find({ members: req.user._id })
    .populate("members", "name email avatar")
    .populate("lastMessage")
    .sort({ updatedAt: -1 });
  res.json(conversations);
};

exports.createConversation = async (req, res) => {
  const { userId } = req.body;
  let conversation = await Conversation.findOne({
    isGroup: false,
    members: { $all: [req.user._id, userId] },
  }).populate("members", "name email avatar").populate("lastMessage");

  if (!conversation) {
    conversation = await Conversation.create({
      members: [req.user._id, userId],
    });
    conversation = await conversation.populate("members", "name email avatar");
  }
  res.json(conversation);
};

exports.createGroup = async (req, res) => {
  const { name, members } = req.body;
  const conversation = await Conversation.create({
    isGroup: true,
    groupName: name,
    members: [...members, req.user._id],
    admin: req.user._id,
  });
  res.status(201).json(await conversation.populate("members", "name email avatar"));
};

exports.markAsRead = async (req, res) => {
  await Message.updateMany(
    { conversation: req.params.id, readBy: { $ne: req.user._id } },
    { $push: { readBy: req.user._id } }
  );
  res.json({ success: true });
};