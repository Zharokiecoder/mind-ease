"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowLeft, MoreVertical } from "lucide-react";
import BottomNav from "../components/BottomNav";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey, I'm really glad you're here 💛 This is your safe space — no judgment, just honest conversation. What's on your mind today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setLoading(true);

    // Add user message
    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage }
    ];
    setMessages(newMessages);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });

      const data = await response.json();

      setMessages([
        ...newMessages,
        { role: "assistant", content: data.reply }
      ]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Can you try again? 💛"
        }
      ]);
    }

    setLoading(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <main style={{
      background: "var(--bg-main)", height: "100vh",
      display: "flex", flexDirection: "column",
      position: "relative", overflow: "hidden",
    }}>
      {/* Subtle decorative blobs */}
      <div className="blob blob-green" style={{ width: 300, height: 300, top: -100, right: -100, opacity: 0.5 }} />
      <div className="blob blob-sage" style={{ width: 200, height: 200, bottom: 100, left: -60, opacity: 0.4 }} />

      {/* Header */}
      <div style={{
        padding: "12px 20px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(245, 247, 245, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border-subtle)",
        flexShrink: 0, position: "relative", zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => router.push("/dashboard")}
            className="btn btn-icon"
            style={{ width: 36, height: 36, borderRadius: 10 }}
          >
            <ArrowLeft size={18} />
          </button>

          {/* Avatar */}
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: "linear-gradient(135deg, var(--primary), var(--accent-teal))",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 18,
            boxShadow: "0 4px 12px rgba(45, 139, 95, 0.2)",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89-.63.89-.3A17 17 0 0 0 17 8z" />
              <path d="M2 2c5 5 9.03 9.97 12 18" />
            </svg>
          </div>

          <div>
            <div style={{
              fontWeight: 600, fontSize: 15, color: "var(--text-primary)",
              fontFamily: "var(--font-accent)",
            }}>MindEase</div>
            <div style={{
              fontSize: 12, color: "var(--primary)",
              display: "flex", alignItems: "center", gap: 4,
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "var(--primary)",
                boxShadow: "0 0 6px rgba(45, 139, 95, 0.4)",
              }} />
              Always here for you
            </div>
          </div>
        </div>

        <button className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: "20px 16px 100px",
        display: "flex", flexDirection: "column", gap: 14,
        position: "relative", zIndex: 1,
      }}>
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={`${msg.role}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                alignItems: "flex-end", gap: 10,
              }}
            >
              {/* MindEase avatar */}
              {msg.role === "assistant" && (
                <div style={{
                  width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                  background: "linear-gradient(135deg, var(--primary), var(--accent-teal))",
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px rgba(45, 139, 95, 0.15)",
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89-.63.89-.3A17 17 0 0 0 17 8z" />
                    <path d="M2 2c5 5 9.03 9.97 12 18" />
                  </svg>
                </div>
              )}

              {/* Bubble */}
              <div style={{
                maxWidth: "72%",
                padding: "14px 18px",
                borderRadius: msg.role === "user"
                  ? "20px 20px 4px 20px"
                  : "20px 20px 20px 4px",
                background: msg.role === "user"
                  ? "linear-gradient(135deg, var(--primary), var(--primary-dark))"
                  : "var(--bg-card)",
                border: msg.role === "user"
                  ? "none"
                  : "1px solid var(--border-light)",
                boxShadow: msg.role === "user"
                  ? "0 4px 14px rgba(45, 139, 95, 0.2)"
                  : "var(--shadow-sm)",
                fontSize: 14,
                color: msg.role === "user" ? "white" : "var(--text-primary)",
                lineHeight: 1.65,
                wordBreak: "break-word",
              }}>
                {msg.content}
              </div>

              {/* User avatar */}
              {msg.role === "user" && (
                <div style={{
                  width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                  background: "var(--bg-soft)",
                  border: "1px solid var(--border-light)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 14,
                }}>😊</div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: "flex", alignItems: "flex-end", gap: 10 }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: "linear-gradient(135deg, var(--primary), var(--accent-teal))",
              display: "flex", alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89-.63.89-.3A17 17 0 0 0 17 8z" />
                <path d="M2 2c5 5 9.03 9.97 12 18" />
              </svg>
            </div>
            <div className="card" style={{
              padding: "14px 18px",
              borderRadius: "20px 20px 20px 4px",
              display: "flex", gap: 5, alignItems: "center",
            }}>
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                  style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: "var(--primary)",
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div style={{
        padding: "12px 16px 22px",
        background: "rgba(245, 247, 245, 0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid var(--border-subtle)",
        flexShrink: 0, position: "relative", zIndex: 10,
      }}>
        <div style={{
          display: "flex", alignItems: "flex-end",
          gap: 10, maxWidth: 720, margin: "0 auto",
        }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Talk to me... I'm listening 🌿"
            rows={1}
            style={{
              flex: 1, resize: "none",
              background: "var(--bg-card)",
              border: "1.5px solid var(--border-light)",
              borderRadius: 18, padding: "12px 16px",
              color: "var(--text-primary)", fontSize: 14,
              lineHeight: 1.5, outline: "none",
              maxHeight: 120, overflowY: "auto",
              fontFamily: "inherit",
              transition: "border-color 0.25s, box-shadow 0.25s",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.boxShadow = "0 0 0 3px var(--primary-subtle)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--border-light)";
              e.currentTarget.style.boxShadow = "none";
            }}
            onInput={e => {
              const el = e.target as HTMLTextAreaElement;
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 120) + "px";
            }}
          />

          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            style={{
              width: 46, height: 46, borderRadius: 14,
              background: input.trim() && !loading
                ? "linear-gradient(135deg, var(--primary), var(--primary-dark))"
                : "var(--bg-soft)",
              border: "none",
              cursor: input.trim() && !loading
                ? "pointer" : "not-allowed",
              display: "flex", alignItems: "center",
              justifyContent: "center", flexShrink: 0,
              transition: "all 0.25s",
              boxShadow: input.trim() && !loading
                ? "0 4px 16px rgba(45, 139, 95, 0.3)" : "none",
            }}
          >
            <Send
              size={18}
              color={input.trim() && !loading ? "white" : "var(--text-muted)"}
            />
          </button>
        </div>

        <p style={{
          textAlign: "center", color: "var(--text-muted)",
          fontSize: 11, marginTop: 8,
        }}>
          MindEase is not a replacement for professional help.
          If you&apos;re in crisis, please reach out to a professional.
        </p>
      </div>
    </main>
  );
}