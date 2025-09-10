"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User } from "lucide-react";

export default function Home() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: userMsg.content }),
    });

    const data = await res.json();
    const aiMsg = { role: "assistant", content: data.output };

    setMessages((prev) => [...prev, aiMsg]);
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-100 via-white to-indigo-50 p-6 font-sans">
      {/* Title */}
      <h1 className="text-4xl font-extrabold mb-6 text-indigo-700 drop-shadow">
        AI Chat Assistant
      </h1>

      {/* Chat Container */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6 flex flex-col border border-gray-200">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto mb-4 h-96 space-y-4 pr-2">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start space-x-3 ${
                msg.role === "user" ? "justify-end text-right" : "justify-start text-left"
              }`}
            >
              {msg.role === "assistant" && (
                <Bot className="w-6 h-6 text-indigo-600 flex-shrink-0" />
              )}
              <div
                className={`px-4 py-2 rounded-2xl shadow-sm max-w-sm ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white font-medium"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <User className="w-6 h-6 text-indigo-600 flex-shrink-0" />
              )}
            </motion.div>
          ))}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
              className="text-gray-500 italic"
            >
              AI is thinking...
            </motion.div>
          )}
        </div>

        {/* Input Box */}
        <form
          onSubmit={sendMessage}
          className="flex items-center bg-gray-50 rounded-xl border p-2"
        >
          <input
            type="text"
            className="flex-1 border-none bg-transparent p-3 rounded-lg text-indigo-700 font-semibold placeholder-gray-400 focus:outline-none focus:ring-0"
            placeholder="💬 Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition flex items-center space-x-1"
          >
            <Send className="w-5 h-5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </main>
  );
}
