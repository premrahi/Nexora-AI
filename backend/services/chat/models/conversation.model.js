import mongoose, { Schema } from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "New Chat",
    },
    userId: {
      type: String,
    },
  },
  { timeStamps: true },
);

const Conversation = mongoose.model("Conversation", conversationSchema);

export default conversationSchema;