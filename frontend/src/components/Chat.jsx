import ChatInput from "./ChatInput";
import MsgList from "./MsgList";
import Nav from "./Nav";

const Chat = () => {
  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <MsgList />
      <ChatInput />
    </div>
  )
}

export default Chat