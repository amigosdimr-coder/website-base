import React, { useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { Bot, Send, X, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const SESSION_KEY = "residin_chat_session";

function getSessionId() {
  let s = localStorage.getItem(SESSION_KEY);
  if (!s) {
    s = `res-${Math.random().toString(36).slice(2)}-${Date.now()}`;
    localStorage.setItem(SESSION_KEY, s);
  }
  return s;
}

// Convert [id:slug-xxx] markers in the assistant text into React elements linking to /property/:slug
function renderText(text) {
  if (!text) return null;
  const regex = /\[id:([a-z0-9-]+)\]/gi;
  const parts = [];
  let last = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={parts.length} to={`/property/${m[1]}`} className="text-[#006AFF] font-semibold underline">View listing</Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) => <React.Fragment key={i}>{p}</React.Fragment>);
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm Resi — your residin.in property concierge. Tell me your budget, city, and BHK, and I'll find your best fits. ✨" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = async (e) => {
    e?.preventDefault?.();
    const text = input.trim();
    if (!text || busy) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setBusy(true);
    try {
      const { data } = await api.post("/chat", { session_id: getSessionId(), message: text });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Sorry, I'm having trouble reaching my brain. Please try again in a moment." }]);
    } finally {
      setBusy(false);
    }
  };

  const quickPrompts = [
    "3 BHK apartments in Mumbai under 5 Cr",
    "Rent options in Bangalore under 50k",
    "Villas with 360° tour",
  ];

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-5 z-50 bg-[#006AFF] hover:bg-[#0055cc] text-white rounded-full shadow-lg flex items-center gap-2 pl-3 pr-4 py-3 zbtn"
          aria-label="Open chat"
        >
          <div className="relative">
            <Bot className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#006AFF]" />
          </div>
          <span className="text-sm font-semibold hidden sm:inline">Ask Resi AI</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[min(380px,calc(100vw-24px))] h-[min(600px,calc(100vh-140px))] rounded-2xl bg-white shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          <div className="px-4 py-3 bg-[#006AFF] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold leading-tight">Resi</div>
                <div className="text-xs text-white/80">AI property concierge</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user" ? "bg-[#006AFF] text-white rounded-br-sm" : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
                }`}>
                  {m.role === "user" ? m.content : renderText(m.content)}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm">
                  <span className="inline-block w-2 h-2 bg-gray-400 rounded-full mr-1 animate-pulse" />
                  <span className="inline-block w-2 h-2 bg-gray-400 rounded-full mr-1 animate-pulse" style={{ animationDelay: "120ms" }} />
                  <span className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: "240ms" }} />
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {quickPrompts.map((q) => (
                <button key={q} onClick={() => setInput(q)} className="text-xs border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-100 zbtn">
                  {q}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={send} className="p-3 border-t border-gray-200 bg-white flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about properties, cities, budgets..."
              className="flex-1 h-10 px-3 rounded-lg border border-gray-300 focus:border-[#006AFF] outline-none text-sm"
              disabled={busy}
            />
            <Button type="submit" disabled={busy || !input.trim()} className="bg-[#006AFF] hover:bg-[#0055cc] text-white h-10 w-10 p-0">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
