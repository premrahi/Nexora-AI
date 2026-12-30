import { useDispatch, useSelector } from "react-redux";
import ChatInput from "./ChatInput";
import MsgList from "./MsgList";
import Nav from "./Nav";
import { useEffect } from "react";
import getMessage from "../features/getMessages";
import { setMessage } from "../redux/messageSlice";

const Chat = () => {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const dispatch = useDispatch() ; 
  useEffect(() => {
    const getMsg = async () => {
      if (selectedConversation) {

        if(selectedConversation?.title == "New Chat") return ;
        const data = await getMessage(selectedConversation?._id);
        dispatch(setMessage(data)) ;
      }
    };
    getMsg() ;
  }, [selectedConversation]);

  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <MsgList />
      <ChatInput />
    </div>
  );
};

export default Chat;
