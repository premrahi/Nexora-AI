import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const createConversation = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    console.log("userId", userId);

    const conversation = await Conversation.create({
      userId: userId,
    });

    res.status(200).json(conversation);
  } catch (e) {
    return res.status(500).json({ message: `get conversation error ${e}` });
  }
};

export const getConversation = async (req, res) => {
  try {
    const userId = req.header["x-user-id"];
    console.log("user id ,", userId);

    const conversation = await Conversation.find({
      userId: userId,
    }).sort({ updatedAt: -1 });
    res.status(200).json(conversation);
  } catch (e) {
    return res.status(500).json({ message: `get conversation error ${e}` });
  }
};

export const updateConversationTitle = async (req, res) => {
  try {
    const { id, title } = req.body;
    const conversation = await Conversation.findByIdAndUpdate(id, { title });
    res.status(200).json(conversation);
  } catch (e) {
    return res.status(500).json({ message: `get conversation error ${e}` });
  }
};

export const saveMessage = async (req, res) => {
  try {
    const { conversationId, role, content } = req.body;

    const message = await Message.create({
      conversationId,
      content,
      role,
    });

    return res.status(200).json(message);
  } catch (e) {
    return res.status(500).json({ message: `save message error ${e}` });
  }
};

export const getMessage = async (req, res) => {
  try {
    const { conversationId } = req.body;

    const messages = await Message.find({
      conversationId,
    }).sort({ updatedAt: -1 });

    return res.status(200).json(messages);
  } catch (e) {
    return res.status(500).json({ message: `get message error ${e}` });
  }
};
