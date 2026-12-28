import { getModel } from "../config/llmModels.js";

const chatAgent = async (state) => {
  const llm = await getModel("chat");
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
  const response = await llm.invoke([
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "user",
      content: state.prompt,
    },
  ]);

  return {
    ...state,
    aiResponse: response,
  };
};

export default chatAgent;
