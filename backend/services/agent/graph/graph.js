import chatAgent from "../agents/chat.agent";
import codingAgent from "../agents/coding.agent";
import imageGenAgent from "../agents/imageGen.agent";
import pdfAgent from "../agents/pdf.agent";
import pptAgent from "../agents/pptagent";
import searchAgent from "../agents/search.agent";
import { Router } from "./Router";
import { agentState } from "./state";
import { StateGraph } from "@langchain/langgraph";

const workflow = new StateGraph(agentState);

workflow.addNode("router", Router);
workflow.addNode("chat", chatAgent);
workflow.addNode("search", searchAgent);
workflow.addNode("ppt", pptAgent);
workflow.addNode("pdf", pdfAgent);
workflow.addNode("coding", codingAgent);
workflow.addNode("imageGen", imageGenAgent);

workflow.addEdge("__start__", "router");
workflow.addConditionalEdges(
  "router",
  (state) => {
    switch (state.agent) {
      case "chat":
        return "chat";
      case "search":
        return "search";
      case "coding":
        return "coding";
      case "ppt":
        return "ppt";
      case "pdf":
        return "pdf";
      case "imageGen":
        return "imageGen";

      default:
        return "chat";
    }
  },
  {
    chat: "chat",
    search: "search",
    coding: "coding",
    pdf: "pdf",
    ppt: "ppt",
    imageGen: "imageGen",
  },
);

workflow.addEdge("search", "chat");

workflow.addEdge("chat", "__end__");
workflow.addEdge("coding", "__end__");
workflow.addEdge("ppt", "__end__");
workflow.addEdge("pdf", "__end__");
workflow.addEdge("imageGen", "__end__");


export const graph = workflow.compile() ;