import { getModel } from "../config/llmModels.js";

const chatAgent = async(state) => {
    const llm = await getModel("chat") 
    const prompt  = `You are NexoraAI, an intelligent AI assistant.` ;
    const response = await llm.invoke([
        {
            "role" : "system",
            "content" : prompt
        },
        {
            "role" : "Human",
            "Content" : state.prompt
        }
    ])


    return {
        ...state,
        aiResponse : response
    }
}

export default chatAgent ;