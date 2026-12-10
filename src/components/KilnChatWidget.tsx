"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, SITE_DOMAIN, SITE_URL } from "@/lib/site";

interface Msg {
  role: "user" | "assistant";
  content: string;
  options?: string[];
}

export default function KilnChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("anon");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi! Ask me how to estimate your pottery kiln firing electricity cost, split firing expenses per mug or bowl, log kiln loads, or choose kiln shelves, posts, stilts, and 240V energy monitors.",
      options: [
        "How much does a Cone 6 glaze firing cost in a 7 cu ft kiln?",
        "How do I split kiln electricity cost per mug or bowl?",
        "Cordierite vs. silicon carbide shelves: which saves more kWh?",
      ],
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("klc_visitor_id");
      if (stored) {
        setVisitorId(stored);
      } else {
        const id = "v_" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("klc_visitor_id", id);
        setVisitorId(id);
      }
      const savedSess = localStorage.getItem("klc_session_id");
      if (savedSess) setSessionId(savedSess);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : SITE_URL,
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem("klc_session_id", data.session_id);
        } catch {
          // ignore
        }
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "I can help you estimate your firing kWh bill and split the cost across ceramic pieces. Try the calculator at /calculator/!",
          options: Array.isArray(data?.suggested_options) ? data.suggested_options : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment, or use our Kiln Load Cost Calculator directly on the page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[460px] w-[340px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-[#e7e0d8] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#9a3412] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">{SITE_DOMAIN} Advisor</p>
              <p className="text-[11px] text-orange-100">Kiln kWh &amp; Per-Piece Cost AI</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs font-bold hover:bg-white/15"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf8f5] p-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#9a3412] text-white"
                      : "border border-[#e7e0d8] bg-white text-[#1c1917]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.options && idx === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#e7e0d8] bg-white px-2.5 py-1 text-left text-[11px] font-medium text-[#9a3412] transition hover:bg-[#fff7ed]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-[11px] font-medium text-[#78716c]">
                Calculating kiln load figures…
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#e7e0d8] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about kiln kWh or piece costs…"
              className="flex-1 rounded-xl border border-[#e7e0d8] px-3 py-2 text-xs text-[#1c1917] focus:border-[#9a3412] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#9a3412] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#7c2d12] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#9a3412] px-4 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#7c2d12]"
        >
          <span>Kiln Cost AI Chat</span>
        </button>
      )}
    </div>
  );
}
