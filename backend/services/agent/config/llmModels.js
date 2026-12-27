import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const groq = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-20b",
});
const genAI = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY, // Default value.
  model: "gemini-2.5-flash",
});

export const getModel = async (agent) => {
  switch (agent) {
    case "chat":
      return groq;
    case "search":
      return groq;
   case "coding":
  return genAI;
    default:
      return groq;
  }
};


