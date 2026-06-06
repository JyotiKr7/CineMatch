import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, HelpCircle, Film } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

export default function AiAssistant({ currentUser }: { currentUser: any }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m_init",
      sender: "ai",
      text: `Hello ${currentUser?.username || "CineMatch explorer"}! I am your server-side **CineMatch AI Streaming Assistant**.\n\nI am grounded in our database containing movies from **Christopher Nolan**, **Denis Villeneuve**, and **Hayao Miyazaki**. Speak to me about your favorite genres or director themes!`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "What is the best Sci-Fi movie?",
    "Compare streaming platforms",
    "Find Japanese animation",
    "Explain Oppenheimer's box office"
  ];

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || sending) return;

    const userMsg: Message = {
      id: `u_${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const response = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          userContext: currentUser
        })
      });

      const data = await response.json();

      const aiMsg: Message = {
        id: `ai_${Date.now()}`,
        sender: "ai",
        text: data.responseText,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errMsg: Message = {
        id: `ai_err_${Date.now()}`,
        sender: "ai",
        text: "I faced a connection failure. Please make sure the server is fully running and try again.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="bg-[#0B0F19]/90 border border-gray-800 rounded-xl p-5 shadow-xl flex flex-col h-[520px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-900 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-violet-400 animate-pulse" />
          <div>
            <h3 className="text-sm font-sans font-bold text-white tracking-tight">AI Movie Companion</h3>
            <span className="text-[10px] font-mono text-emerald-400">Model: gemini-3.5-flash (with Grounding)</span>
          </div>
        </div>
        <div className="text-[10px] uppercase font-mono text-gray-500">
          SECURE PROXY LINKED
        </div>
      </div>

      {/* Messages Logs */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin scrollbar-thumb-gray-800">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 max-w-[85%] ${m.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            <div className={`p-2.5 rounded-full flex-shrink-0 ${m.sender === "user" ? "bg-violet-950 text-violet-300" : "bg-gray-900 text-gray-400"}`}>
              {m.sender === "user" ? <User size={15} /> : <Sparkles size={15} />}
            </div>
            <div className={`p-3.5 rounded-xl text-[13px] leading-relaxed font-sans ${m.sender === "user" ? "bg-violet-600 text-white rounded-tr-none" : "bg-[#111625]/90 border border-gray-800/80 text-gray-100 rounded-tl-none whitespace-pre-wrap"}`}>
              {m.text}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="p-2.5 rounded-full flex-shrink-0 bg-gray-950 text-violet-400 animate-pulse">
              <Sparkles size={15} />
            </div>
            <div className="bg-[#111625]/60 border border-gray-900 px-4 py-3.5 rounded-xl rounded-tl-none flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="mt-4 flex flex-wrap gap-2">
        {quickPrompts.map((qp, index) => (
          <button
            key={index}
            onClick={() => handleSend(qp)}
            disabled={sending}
            className="text-[11px] font-mono select-none px-3 py-1.5 rounded-lg border border-gray-800 bg-[#0F131E] text-gray-400 hover:text-white hover:border-violet-500/50 transition duration-300 disabled:opacity-50"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input controls */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="mt-4 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask CineMatch AI (e.g., recommend me something like Interstellar...)"
          className="flex-1 bg-[#111625] border border-gray-800 focus:border-violet-500 rounded-lg px-4 py-2 text-[13px] text-white focus:outline-none focus:ring-1 focus:ring-violet-500"
          disabled={sending}
        />
        <button
          type="submit"
          disabled={!input.trim() || sending}
          className="p-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition duration-300 disabled:bg-gray-800 disabled:text-gray-600 disabled:opacity-50"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
