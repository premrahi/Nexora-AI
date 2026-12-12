import api from "../utils/axios.js";

const getCurrentUser = async () => {
  try {
    const { data } = await api .get("/api/me");
    console.log(data);
  } catch (e) {
    console.log(`get current user error ,${e}`);
  }
};

export default getCurrentUser;
