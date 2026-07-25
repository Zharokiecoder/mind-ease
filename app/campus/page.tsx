"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import BottomNav from "../components/BottomNav";

interface Message { role: "user" | "assistant"; content: string; }

const QUICK_QUESTIONS = [
  "Where is the counseling center?",
  "How do I defer an exam?",
  "What scholarships are available?",
  "Where can I get academic support?",
  "What are the library hours?",
  "Who do I contact in an emergency?",
  "How do I appeal a grade?",
  "Where is the health center?",
];

export default function CampusPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([{
    role: "assistant",
    content: "Hi! I'm your campus resource guide 🎓 I can help you find counseling services, academic support, library info, financial aid, emergency contacts, and more. What do you need help with today?"
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text?: string) {
    const userMessage = (text || input).trim();
    if (!userMessage || loading) return;
    setInput("");
    setLoading(true);

    const newMessages: Message[] = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);

    try {
      const res = await fetch("/api/campus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "I'm having trouble connecting. Make sure Ollama is running." }]);
    }
    setLoading(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  return (
    <main style={{ background: "var(--bg-main)", height: "100vh", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <div className="blob blob-blue" style={{ width: 280, height: 280, top: -80, right: -80, opacity: 0.5 }} />
      <div className="blob blob-teal" style={{ width: 200, height: 200, bottom: 120, left: -60, opacity: 0.4 }} />

      {/* Header */}
      <div style={{
        padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(245, 247, 245, 0.9)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border-subtle)", flexShrink: 0, position: "relative", zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => router.push("/dashboard")} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
            <ArrowLeft size={18} />
          </button>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: "linear-gradient(135deg, var(--accent-blue), var(--accent-teal))",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
            boxShadow: "0 4px 12px rgba(74, 144, 217, 0.2)",
          }}>🎓</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>Campus Guide</div>
            <div style={{ fontSize: 12, color: "var(--accent-blue)", display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-blue)", boxShadow: "0 0 6px rgba(74,144,217,0.4)" }} />
              Powered by Gemma 4
            </div>
          </div>
        </div>
      </div>

      {/* Quick questions */}
      <div style={{
        padding: "10px 16px", display: "flex", gap: 8, overflowX: "auto",
        borderBottom: "1px solid var(--border-subtle)", flexShrink: 0,
        background: "rgba(245, 247, 245, 0.8)", position: "relative", zIndex: 9,
      }}>
        {QUICK_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            disabled={loading}
            style={{
              flexShrink: 0, padding: "6px 14px", borderRadius: "var(--radius-full)",
              background: "var(--bg-card)", border: "1px solid var(--border-light)",
              fontSize: 12, color: "var(--text-secondary)", cursor: "pointer",
              fontFamily: "var(--font-body)", whiteSpace: "nowrap",
              transition: "all 0.2s", boxShadow: "var(--shadow-xs)",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--accent-blue-subtle)"; e.currentTarget.style.color = "var(--accent-blue)"; e.currentTarget.style.borderColor = "rgba(74,144,217,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--bg-card)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.borderColor = "var(--border-light)"; }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "20px 16px 100px",
        display: "flex", flexDirection: "column", gap: 14, position: "relative", zIndex: 1,
      }}>
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={`${msg.role}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", alignItems: "flex-end", gap: 10 }}
            >
              {msg.role === "assistant" && (
                <div style={{
                  width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                  background: "linear-gradient(135deg, var(--accent-blue), var(--accent-teal))",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                }}>🎓</div>
              )}
              <div style={{
                maxWidth: "72%", padding: "12px 16px",
                borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: msg.role === "user"
                  ? "linear-gradient(135deg, var(--accent-blue), #3a7bc8)"
                  : "var(--bg-card)",
                border: msg.role === "user" ? "none" : "1px solid var(--border-light)",
                boxShadow: msg.role === "user" ? "0 4px 14px rgba(74,144,217,0.25)" : "var(--shadow-sm)",
                fontSize: 14, color: msg.role === "user" ? "white" : "var(--text-primary)",
                lineHeight: 1.65, whiteSpace: "pre-wrap", wordBreak: "break-word",
              }}>
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div style={{
                  width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                  background: "var(--bg-soft)", border: "1px solid var(--border-light)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                }}>🎓</div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg, var(--accent-blue), var(--accent-teal))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🎓</div>
            <div className="card" style={{ padding: "12px 16px", borderRadius: "18px 18px 18px 4px", display: "flex", gap: 5, alignItems: "center" }}>
              {[0, 1, 2].map(j => (
                <motion.div key={j} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: j * 0.2 }}
                  style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-blue)" }} />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "10px 16px 22px", background: "rgba(245, 247, 245, 0.92)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid var(--border-subtle)", flexShrink: 0, position: "relative", zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, maxWidth: 720, margin: "0 auto" }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about counseling, library, scholarships, student affairs..."
            rows={1}
            style={{
              flex: 1, resize: "none", background: "var(--bg-card)",
              border: "1.5px solid var(--border-light)", borderRadius: 16,
              padding: "11px 15px", color: "var(--text-primary)", fontSize: 14,
              lineHeight: 1.5, outline: "none", maxHeight: 120, fontFamily: "inherit",
              transition: "border-color 0.25s, box-shadow 0.25s",
            }}
            onFocus={e => { e.currentTarget.style.borderColor = "var(--accent-blue)"; e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-blue-subtle)"; }}
            onBlur={e => { e.currentTarget.style.borderColor = "var(--border-light)"; e.currentTarget.style.boxShadow = "none"; }}
            onInput={e => { const el = e.target as HTMLTextAreaElement; el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight, 120) + "px"; }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              width: 44, height: 44, borderRadius: 13, border: "none", cursor: input.trim() && !loading ? "pointer" : "not-allowed",
              background: input.trim() && !loading ? "linear-gradient(135deg, var(--accent-blue), #3a7bc8)" : "var(--bg-soft)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              transition: "all 0.25s", boxShadow: input.trim() && !loading ? "0 4px 14px rgba(74,144,217,0.3)" : "none",
            }}
          >
            <Send size={17} color={input.trim() && !loading ? "white" : "var(--text-muted)"} />
          </button>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
