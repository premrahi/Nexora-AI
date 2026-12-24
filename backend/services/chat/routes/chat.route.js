import express from "express";
import {
  createConversation,
  getConversation,
  getMessage,
  saveMessage,
  updateConversationTitle,
} from "../controller/chat.controller.js";

const chatRouter = express.Router();

chatRouter.get("/create-conversation", createConversation);
chatRouter.get("/get-conversations", getConversation);
chatRouter.post("/save-message", saveMessage);
chatRouter.post("/get-messages/:conversationId", getMessage);
chatRouter.post("/update-conversation", updateConversationTitle);

export default chatRouter;
