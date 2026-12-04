const Message = require("../models/Message");
const Conversation = require("../models/Conversation");
const cloudinary = require("../config/cloudinary");

exports.getMessages = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const messages = await Message.find({ conversation: req.params.conversationId })
    .populate("sender", "name avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({ messages: messages.reverse(), hasMore: messages.length === limit });
};

exports.sendMessage = async (req, res) => {
  const { conversationId, text } = req.body;
  const message = await Message.create({
    conversation: conversationId,
    sender: req.user._id,
    text,
    readBy: [req.user._id],
  });
  await Conversation.findByIdAndUpdate(conversationId, { lastMessage: message._id });
  res.status(201).json(await message.populate("sender", "name avatar"));
};

exports.uploadImage = async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const dataURI = "data:" + req.file.mimetype + ";base64," + b64;
    const result = await cloudinary.uploader.upload(dataURI);
    res.json({ url: result.secure_url });
  } catch (err) { res.status(500).json({ message: err.message }); }
};