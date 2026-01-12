import { useEffect, useRef, useState } from "react";
import Message from "./Message";
import Typing from "./Typing";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setTyping(false);
    }
  }

  return (
    <div className="w-[380px] h-[600px] bg-slate-950 rounded-xl flex flex-col border border-slate-800">
      
      {/* Header */}
      <div className="p-4 text-white font-bold text-center border-b border-slate-800">
        🔥 Shishant AI
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <Message key={i} role={msg.role} content={msg.content} />
        ))}
        {typing && <Typing />}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-slate-800 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 bg-slate-900 text-white px-3 py-2 rounded-lg outline-none"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 px-4 rounded-lg text-white font-semibold"
        >
          Send
        </button>
      </div>
    </div>
  );
}
