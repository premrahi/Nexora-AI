import axios from "axios";

export const getMessages = async(conversationId) => {
    try{
        const {data} = await axios.get(`${process.env.CHAT_SERVICE}/get-messages/${conversationId}`)
        return data ;
    }
    catch (e){
        console.log(`get messages error (agent) : ${e}`) 
        return null;
    }
}