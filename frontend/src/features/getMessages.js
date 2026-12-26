import api from "../utils/axios";

async function getMessage(id) {
  try {
    const { data } = await api.get(`/api/chat/get-messages/${id}`);
    console.log(data) ;
    return data;
  } catch (e) {
    console.log(` get message Error , ${e}`);
    return [];
  }
}

export default getMessage;
