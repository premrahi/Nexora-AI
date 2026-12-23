import api from "../utils/axios";

export const getConversation = async () => {
  try {
    const { data } = await api.get("/api/chat/get-conversations");
    return data;
  } catch (e) {
    console.log(`getConversation error , ${e}`);
    return [];
  }
};
