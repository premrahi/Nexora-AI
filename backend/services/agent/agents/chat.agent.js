import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import { getMemory } from "../config/memory.js";

const chatAgent = async (state) => {
  const llm = await getModel("chat");
  const history = await getMemory(state.conversationId);

  const systemPrompt = `You are NexoraAI, an intelligent AI assistant.

    Rules :
        - For simple questions, greetings and short queries, respond naturally i plain text.
        - For technical, educational, coding, or detailed topics, use clean markdown.
    
    Formatting:
        - Use # for title and ## for sections.
        - Leave a blank line after heading.
        - Use bullet point for list.
        - Use numbered lists for steps.
        - Use fenced code block with language tag for code.
        - Keep paragraph short and readable.
        - Never write headings and content on the same line.
        - Never generate large walls of text.
    `;

  const messages = [new SystemMessage(systemPrompt)];

  history.forEach((msg) => {
    if (msg.role == "user") {
      messages.push(new HumanMessage(msg.content));
    }
    if (msg.role == "assistant") {
      messages.push(new AIMessage(msg.content));
    }
  });

  console.log(messages);

  const response = await llm.invoke(messages);

  return {
    ...state,
    aiResponse: response,
  };
};

export default chatAgent;
