import { useState } from "react";

const ChatbotWidget = () => {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setReply(data.reply);
      setMessage("");
    } catch {
      setReply("Backend not reachable ❌");
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white shadow-xl rounded-xl border">
      <div className="bg-blue-600 text-white p-3 rounded-t-xl">
        Chatbot 🤖
      </div>

      <div className="p-3 space-y-3">
        {/* Quick Replies */}
        <div className="flex gap-2 flex-wrap">
          {["Pricing", "Support", "Contact"].map((text) => (
            <button
              key={text}
              onClick={() => setMessage(text)}
              className="text-sm border px-2 py-1 rounded hover:bg-gray-100"
            >
              {text}
            </button>
          ))}
        </div>

        {/* Bot Reply */}
        {reply && (
          <div className="bg-gray-100 p-2 rounded text-sm">
            <b>Bot:</b> {reply}
          </div>
        )}

        {/* Input */}
        <input
          className="w-full border p-2 rounded text-sm"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message"
        />

        {/* Send Button */}
        <button
          onClick={sendMessage}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatbotWidget;
