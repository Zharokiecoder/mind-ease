"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowLeft, MoreVertical } from "lucide-react";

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
      background: "#12090f", height: "100vh",
      display: "flex", flexDirection: "column"
    }}>

      {/* Header */}
      <div style={{
        padding: "14px 20px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(18,9,15,0.95)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(233,196,106,0.06)",
        flexShrink: 0
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none", border: "none",
              cursor: "pointer", color: "#9d8a96",
              display: "flex", alignItems: "center",
              padding: 4
            }}>
            <ArrowLeft size={20} />
          </button>

          {/* Avatar */}
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: "linear-gradient(135deg,#c9184a,#e9c46a)",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 18
          }}>🧠</div>

          <div>
            <div style={{
              fontWeight: 600, fontSize: 15, color: "#fce4ec"
            }}>MindEase</div>
            <div style={{
              fontSize: 12, color: "#52d88a",
              display: "flex", alignItems: "center", gap: 4
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#52d88a"
              }} />
              Always here for you
            </div>
          </div>
        </div>

        <button style={{
          background: "none", border: "none",
          cursor: "pointer", color: "#9d8a96", padding: 4
        }}>
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: "20px 16px",
        display: "flex", flexDirection: "column", gap: 12
      }}>
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                alignItems: "flex-end", gap: 8
              }}>

              {/* MindEase avatar */}
              {msg.role === "assistant" && (
                <div style={{
                  width: 30, height: 30, borderRadius: 9, flexShrink: 0,
                  background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 14
                }}>🧠</div>
              )}

              {/* Bubble */}
              <div style={{
                maxWidth: "72%",
                padding: "12px 16px",
                borderRadius: msg.role === "user"
                  ? "18px 18px 4px 18px"
                  : "18px 18px 18px 4px",
                background: msg.role === "user"
                  ? "linear-gradient(135deg,#6b0f2a,#7d5a1a)"
                  : "#1c1018",
                border: msg.role === "user"
                  ? "1px solid rgba(201,24,74,0.3)"
                  : "1px solid rgba(233,196,106,0.08)",
                fontSize: 14,
                color: "#fce4ec",
                lineHeight: 1.65,
                wordBreak: "break-word"
              }}>
                {msg.content}
              </div>

              {/* User avatar */}
              {msg.role === "user" && (
                <div style={{
                  width: 30, height: 30, borderRadius: 9, flexShrink: 0,
                  background: "#231520",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 14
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
            style={{
              display: "flex", alignItems: "flex-end", gap: 8
            }}>
            <div style={{
              width: 30, height: 30, borderRadius: 9,
              background: "linear-gradient(135deg,#c9184a,#e9c46a)",
              display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 14
            }}>🧠</div>
            <div style={{
              padding: "14px 18px",
              borderRadius: "18px 18px 18px 4px",
              background: "#1c1018",
              border: "1px solid rgba(233,196,106,0.08)",
              display: "flex", gap: 5, alignItems: "center"
            }}>
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                  style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: "#ff8fa3"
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
        padding: "12px 16px 20px",
        background: "rgba(18,9,15,0.95)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(233,196,106,0.06)",
        flexShrink: 0
      }}>
        <div style={{
          display: "flex", alignItems: "flex-end",
          gap: 10, maxWidth: 720, margin: "0 auto"
        }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Talk to me... I'm listening 💙"
            rows={1}
            style={{
              flex: 1, resize: "none",
              background: "#1c1018",
              border: "1px solid rgba(233,196,106,0.1)",
              borderRadius: 16, padding: "12px 16px",
              color: "#fce4ec", fontSize: 14,
              lineHeight: 1.5, outline: "none",
              maxHeight: 120, overflowY: "auto",
              fontFamily: "inherit"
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
              width: 44, height: 44, borderRadius: 12,
              background: input.trim() && !loading
                ? "linear-gradient(135deg,#c9184a,#e9c46a)"
                : "#231520",
              border: "none", cursor: input.trim() && !loading
                ? "pointer" : "not-allowed",
              display: "flex", alignItems: "center",
              justifyContent: "center", flexShrink: 0,
              transition: "all 0.2s ease",
              boxShadow: input.trim() && !loading
                ? "0 4px 16px rgba(201,24,74,0.3)" : "none"
            }}>
            <Send
              size={18}
              color={input.trim() && !loading ? "white" : "#6b5a63"}
            />
          </button>
        </div>

        <p style={{
          textAlign: "center", color: "#4a3a42",
          fontSize: 11, marginTop: 8
        }}>
          MindEase is not a replacement for professional help.
          If you're in crisis, please reach out to a professional.
        </p>
      </div>
    </main>
  );
}