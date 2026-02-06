import { useState, useEffect, useRef } from "react";

const ChatbotWidget = () => {
  const [message, setMessage] = useState<string>("");
  const [history, setHistory] = useState<{role: string, text: string}[]>([
    { role: "bot", text: "Hi! I'm the AmplifyEase assistant. How can I help you today?" }
  ]);
  
  // FIX 1: Defined the Ref type
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // FIX 2: Defined input type as an optional string
  const sendMessage = async (input?: string) => {
    const textToSend = input || message;
    if (!textToSend.trim()) return;

    setHistory((prev) => [...prev, { role: "user", text: textToSend }]);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });
      const data = await res.json();
      setHistory((prev) => [...prev, { role: "bot", text: data.reply }]);
    } catch {
      setHistory((prev) => [...prev, { role: "bot", text: "Backend not reachable ❌" }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-white shadow-2xl rounded-2xl border flex flex-col overflow-hidden transition-all">
      <div className="bg-blue-600 p-4 text-white font-bold">AmplifyEase Support 🤖</div>

      <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {history.map((chat, i) => (
          <div key={i} className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
              chat.role === "user" ? "bg-blue-600 text-white" : "bg-white border text-gray-800"
            }`}>
              {chat.text}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="p-2 flex gap-2 overflow-x-auto border-t bg-white">
        {["Pricing", "Internship Info", "Contact"].map((opt) => (
          <button key={opt} onClick={() => sendMessage(opt)} 
            className="text-xs border border-blue-600 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-600 hover:text-white transition">
            {opt}
          </button>
        ))}
      </div>

      <div className="p-4 border-t flex gap-2 bg-white">
        <input 
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
          placeholder="Type your question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={() => sendMessage()} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatbotWidget;