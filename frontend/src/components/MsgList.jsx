import { useSelector } from "react-redux";
import { BrainCircuit } from "lucide-react";
import MessageBubble from "./MessageBubble";

const MsgList = () => {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const { message } = useSelector((state) => state.message);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {message.length === 0 || !selectedConversation ? (
        <div className="flex h-full w-full items-center justify-center text-center">
          <div className="flex w-full max-w-2xl flex-col items-center gap-4">
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-indigo-400/20 bg-indigo-400/[0.08] shadow-lg shadow-indigo-500/10">
                <BrainCircuit
                  size={52}
                  strokeWidth={1.5}
                  className="text-indigo-300"
                  aria-hidden="true"
                />
              </div>

              <h1 className="text-4xl font-semibold tracking-tight text-slate-200 md:text-[45px]">
                NexoraAI
              </h1>
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="text-base font-light tracking-wider text-slate-400 md:text-lg">
                Nexora AI is a multi-agent AI platform that brings specialized
                AI agents into one secure chat workspace, so you can ask,
                create, and get things done in a single conversation.
              </p>

              <p className="text-[15px] font-light tracking-wide text-slate-400">
                How may I help you today?
              </p>

              <p className="text-[15px] font-light tracking-wide text-slate-400">
                Ask me anything: code, ideas, explanations, or just a quick
                question.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-1">
              {["Write a blog", "Explain Redis", "Build a dashboard"].map(
                (s) => (
                  <button className="text-[12px] text-slate-400 hover:bg-white/[0.4] border-white/[0.07] px-3 py-1.5 rounded-lg bg-white/[0.08] hover:text-slate-200 transition-colors duration-150 cursor-pointer">
                    {s}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">{
          message.map((msg ,i) => (
            <div>
              <MessageBubble role={msg?.role} content={msg.content} />
            </div>
          ))
        }</div>
      )}
    </div>
  );
};

export default MsgList;
