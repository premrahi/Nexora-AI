import { getModel } from "../config/llmModels.js";

export const Router = async (state) => {
  const llm = await getModel("router");

  const prompt = `you are an agent router.
    
    Available agents:
    
    - chat
    - search
    - coding
    - pdf
    - ppt
    - image


    Rules:

    chat:
    General conversation,
    explanation,
    learning,
    questions.

    search:
    current events,
    latest information,
    news,
    recent development,
    internet lookup.

    coding:
    Generate code,
    build projects,
    debug code,
    architecture,
    api design.

    pdf:
    Questions  about generate PDFs
    or document context.

    ppt:
    Questions about generate PPTs
    or PPT context.

    image:
    generate image,
    create image.

    Return only one Word:

    chat
    search
    coding
    pdf
    ppt
    image   


    user Query:
    ${state.prompt}     
    `;

  const response = await llm.invoke(prompt);

  return {
    ...state,
    agent: response.content.trim().toLowerCase(),
  };
};
