import { Mic, Paperclip, Send } from "lucide-react";
import { useState } from "react";
import sendMessage from "../features/sendMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../redux/messageSlice";
import { createConversation } from "../features/createConversation";
import {
  setConversationTitle,
  setSelectedConversation,
  addConversation,
} from "../redux/conversationSlice";
import { UpdateConversationTitle } from "../features/updateConversationTitle";
import { agents } from "../utils/agents";

const ChatInput = () => {
  const [value, setValue] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("auto");
  const dispatch = useDispatch();
  const { selectedConversation } = useSelector((state) => state.conversation);

  const handleSendMessage = async () => {
    let conversation = selectedConversation;

    if (!selectedConversation) {
      const conv = await createConversation();

      if (!conv?._id) return;

      dispatch(addConversation(conv));
      dispatch(setSelectedConversation(conv));
      conversation = conv;
    }

    if (conversation.title === "New Chat") {
      await UpdateConversationTitle({
        id: conversation?._id,
        title: value.trim(),
      });
      dispatch(
        setConversationTitle({ id: conversation?._id, title: value.trim() }),
      );
    }

    const payload = {
      prompt: value.trim(),
      conversationId: conversation?._id,
    };

    dispatch(addMessage({ role: "user", content: value.trim() }));

    setValue("");
    const data = await sendMessage(payload);
    dispatch(
      addMessage({
        role: "assistant",
        content: data?.response ?? "",
      }),
    );
  };

  return (
    <div className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]">
      <div className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">
        <div className="flex w-[80%] gap-2 flex-wrap">
          {" "}
          {agents.map((agent) => {
            const isActive = agent.id == selectedAgent;
            const Icon = agent.icon;

            return (
              <div 
              onClick={()=> setSelectedAgent(agent.id)}
                className={`cursor-pointer flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-3 rounded-full text-xs font-medium border transition-all ${isActive ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]" : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]"}`}
              >
                <Icon
                  size={14}
                  className={`${isActive ? "text-white" : "text-slate-500"}`}
                />
                {agent.label}
              </div>
            );
          })}
        </div>

        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask Anything..."
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
          rows={3}
        />
        <div className="flex items-center justify-between">
          <div
            className="flex itme 
          gap-1"
          >
            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer">
              <Paperclip size={16} />
            </button>

            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer">
              <Mic size={16} />
            </button>
          </div>
          <button
            disabled={!value}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 ${
              value.trim()
                ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white"
                : "bg-white/[0.05] text-slate-600 cursor-not-allowed"
            }`}
            onClick={handleSendMessage}
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
