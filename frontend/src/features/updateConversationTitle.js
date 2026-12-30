import api from "../utils/axios";

export const UpdateConversationTitle = async (payload) => {
  try {
    const { data } = await api.post("/api/chat/update-conversation" , payload);
    return data;
  } catch (e) {
    console.log(`update conversation title error , ${e}`);
    return []
  }
};
