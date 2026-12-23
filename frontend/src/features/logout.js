import api from "../utils/axios";

async function logOut() {
  try {
    const { data } = await api.get("/api/auth/logout");
    console.log(data);
  } catch (e) {
    console.log(`logOut error , ${e}`);
  }
}

export default logOut;
