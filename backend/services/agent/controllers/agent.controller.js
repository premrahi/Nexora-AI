import { addMsgMemory } from "../config/memory.js";
import { graph } from "../graph/graph.js";
import axios from "axios";

export const agent = async (req, res) => {
  try {
    const { prompt, conversationId } = req.body;

    await addMsgMemory(conversationId, "user", prompt);

    await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
      conversationId,
      role: "user",
      content: prompt,
    });

    const result = await graph.invoke({
      prompt,
      conversationId,
    });

    const response = result.aiResponse;
    await addMsgMemory(conversationId, "assistant", response?.content);

    await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
      conversationId,
      role: "assistant",
      content: response.content,
    });
    return res.status(200).json({
      response: response?.content ?? response,
    });
  } catch (e) {
    console.error("Agent error:", e);
    return res.status(500).json({ message: e.message });
  }
};
