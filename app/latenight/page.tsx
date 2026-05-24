"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Moon, Wind, Heart } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const breathingSteps = [
  { label: "Breathe in", duration: 4, color: "#4f9cf9" },
  { label: "Hold", duration: 4, color: "#9b7fe8" },
  { label: "Breathe out", duration: 6, color: "#52d88a" },
];

export default function LateNightPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"home" | "chat" | "breathing">("home");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey... I'm glad you're here 🌙 Nights can be really heavy sometimes. What's keeping you up?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [breathStep, setBreathStep] = useState(0);
  const [breathActive, setBreathActive] = useState(false);
  const [breathCount, setBreathCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const breathTimer = useRef<NodeJS.Timeout>();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!breathActive) return;
    let step = 0;
    const runStep = () => {
      setBreathStep(step % 3);
      const duration = breathingSteps[step % 3].duration * 1000;
      if (step % 3 === 2) setBreathCount(c => c + 1);
      step++;
      breathTimer.current = setTimeout(runStep, duration);
    };
    runStep();
    return () => clearTimeout(breathTimer.current);
  }, [breathActive]);

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMessage = input.trim();
    setInput("");
    setLoading(true);

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage }
    ];
    setMessages(newMessages);

    try {
      const response = await fetch("/api/latenight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await response.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...newMessages, {
        role: "assistant",
        content: "I'm still here with you 🌙 try again?"
      }]);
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
      background: "#080612",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column"
    }}>

      {/* Header */}
      <div style={{
        padding: "16px 20px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(79,156,249,0.08)",
        background: "rgba(8,6,18,0.95)",
        backdropFilter: "blur(16px)",
        flexShrink: 0
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => mode !== "home" ? setMode("home") : router.push("/dashboard")}
            style={{
              background: "none", border: "none",
              cursor: "pointer", color: "#6b7a9d",
              display: "flex", alignItems: "center", padding: 4
            }}>
            <ArrowLeft size={20} />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Moon size={18} color="#4f9cf9" />
            <span style={{
              fontWeight: 600, fontSize: 16, color: "#c8d8f8"
            }}>Late Night Mode</span>
          </div>
        </div>

        {/* Mode switcher */}
        {mode !== "home" && (
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setMode("chat")}
              style={{
                padding: "6px 14px", borderRadius: 16,
                background: mode === "chat"
                  ? "rgba(79,156,249,0.15)"
                  : "none",
                border: mode === "chat"
                  ? "1px solid rgba(79,156,249,0.3)"
                  : "1px solid transparent",
                color: mode === "chat" ? "#4f9cf9" : "#6b7a9d",
                cursor: "pointer", fontSize: 12, fontWeight: 500
              }}>
              💬 Talk
            </button>
            <button
              onClick={() => setMode("breathing")}
              style={{
                padding: "6px 14px", borderRadius: 16,
                background: mode === "breathing"
                  ? "rgba(82,216,138,0.1)"
                  : "none",
                border: mode === "breathing"
                  ? "1px solid rgba(82,216,138,0.2)"
                  : "1px solid transparent",
                color: mode === "breathing" ? "#52d88a" : "#6b7a9d",
                cursor: "pointer", fontSize: 12, fontWeight: 500
              }}>
              🌬 Breathe
            </button>
          </div>
        )}
      </div>

      {/* Home screen */}
      <AnimatePresence mode="wait">
        {mode === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              flex: 1, display: "flex",
              flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              padding: "40px 24px", textAlign: "center"
            }}>

            {/* Moon animation */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ fontSize: 72, marginBottom: 28 }}>
              🌙
            </motion.div>

            <h1 style={{
              fontSize: 28, fontWeight: 800,
              color: "#c8d8f8", marginBottom: 12,
              lineHeight: 1.2
            }}>
              Can't sleep?
            </h1>

            <p style={{
              color: "#6b7a9d", fontSize: 16,
              lineHeight: 1.75, marginBottom: 48,
              maxWidth: 320
            }}>
              MindEase is here for those heavy nights.
              You don't have to lie there alone.
            </p>

            {/* Options */}
            <div style={{
              display: "flex", flexDirection: "column",
              gap: 14, width: "100%", maxWidth: 340
            }}>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("chat")}
                style={{
                  padding: "18px 24px", borderRadius: 18,
                  background: "rgba(79,156,249,0.08)",
                  border: "1px solid rgba(79,156,249,0.2)",
                  cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16
                }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "rgba(79,156,249,0.12)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", flexShrink: 0
                }}>
                  <Heart size={20} color="#4f9cf9" />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{
                    color: "#c8d8f8", fontWeight: 600,
                    fontSize: 15, marginBottom: 3
                  }}>
                    Talk it out
                  </div>
                  <div style={{ color: "#6b7a9d", fontSize: 13 }}>
                    I'm here to listen, no matter the hour
                  </div>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("breathing")}
                style={{
                  padding: "18px 24px", borderRadius: 18,
                  background: "rgba(82,216,138,0.06)",
                  border: "1px solid rgba(82,216,138,0.15)",
                  cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16
                }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "rgba(82,216,138,0.1)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", flexShrink: 0
                }}>
                  <Wind size={20} color="#52d88a" />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{
                    color: "#c8d8f8", fontWeight: 600,
                    fontSize: 15, marginBottom: 3
                  }}>
                    Breathing exercise
                  </div>
                  <div style={{ color: "#6b7a9d", fontSize: 13 }}>
                    Calm your body and quiet your mind
                  </div>
                </div>
              </motion.button>
            </div>

            <p style={{
              marginTop: 52, color: "#3a3a52",
              fontSize: 13, fontStyle: "italic"
            }}>
              "You don't have to be okay all the time.
              You just have to keep going."
            </p>
          </motion.div>
        )}

        {/* Chat mode */}
        {mode === "chat" && (
          <motion.div
            key="chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              flex: 1, display: "flex",
              flexDirection: "column", overflow: "hidden"
            }}>

            {/* Messages */}
            <div style={{
              flex: 1, overflowY: "auto",
              padding: "20px 16px",
              display: "flex", flexDirection: "column", gap: 12
            }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user"
                      ? "flex-end" : "flex-start",
                    alignItems: "flex-end", gap: 8
                  }}>
                  {msg.role === "assistant" && (
                    <div style={{
                      width: 30, height: 30, borderRadius: 9,
                      background: "rgba(79,156,249,0.15)",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 14,
                      flexShrink: 0
                    }}>🌙</div>
                  )}
                  <div style={{
                    maxWidth: "72%", padding: "12px 16px",
                    borderRadius: msg.role === "user"
                      ? "18px 18px 4px 18px"
                      : "18px 18px 18px 4px",
                    background: msg.role === "user"
                      ? "rgba(79,156,249,0.15)"
                      : "rgba(255,255,255,0.04)",
                    border: msg.role === "user"
                      ? "1px solid rgba(79,156,249,0.25)"
                      : "1px solid rgba(255,255,255,0.06)",
                    fontSize: 14, color: "#c8d8f8",
                    lineHeight: 1.65
                  }}>
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div style={{
                      width: 30, height: 30, borderRadius: 9,
                      background: "rgba(255,255,255,0.05)",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 14,
                      flexShrink: 0
                    }}>😔</div>
                  )}
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    display: "flex", alignItems: "flex-end", gap: 8
                  }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 9,
                    background: "rgba(79,156,249,0.15)",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 14
                  }}>🌙</div>
                  <div style={{
                    padding: "14px 18px",
                    borderRadius: "18px 18px 18px 4px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    display: "flex", gap: 5
                  }}>
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.2, repeat: Infinity,
                          delay: i * 0.2
                        }}
                        style={{
                          width: 7, height: 7, borderRadius: "50%",
                          background: "#4f9cf9"
                        }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div style={{
              padding: "12px 16px 24px",
              borderTop: "1px solid rgba(79,156,249,0.08)",
              background: "rgba(8,6,18,0.95)"
            }}>
              <div style={{
                display: "flex", gap: 10,
                maxWidth: 720, margin: "0 auto",
                alignItems: "flex-end"
              }}>
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tell me what's on your mind..."
                  rows={1}
                  style={{
                    flex: 1, resize: "none",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(79,156,249,0.15)",
                    borderRadius: 16, padding: "12px 16px",
                    color: "#c8d8f8", fontSize: 14,
                    lineHeight: 1.5, outline: "none",
                    maxHeight: 120, fontFamily: "inherit"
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
                      ? "rgba(79,156,249,0.2)"
                      : "rgba(255,255,255,0.04)",
                    border: input.trim() && !loading
                      ? "1px solid rgba(79,156,249,0.4)"
                      : "1px solid rgba(255,255,255,0.06)",
                    cursor: input.trim() && !loading
                      ? "pointer" : "not-allowed",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0
                  }}>
                  <Send size={18} color={
                    input.trim() && !loading ? "#4f9cf9" : "#3a3a52"
                  } />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Breathing mode */}
        {mode === "breathing" && (
          <motion.div
            key="breathing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              flex: 1, display: "flex",
              flexDirection: "column", alignItems: "center",
              justifyContent: "center", padding: 40,
              textAlign: "center"
            }}>

            <p style={{
              color: "#6b7a9d", fontSize: 14,
              marginBottom: 48
            }}>
              4-4-6 breathing — proven to calm your nervous system
            </p>

            {/* Breathing circle */}
            <div style={{ position: "relative", marginBottom: 48 }}>
              <motion.div
                animate={{
                  scale: breathActive
                    ? breathStep === 0 ? [1, 1.4]
                    : breathStep === 1 ? 1.4
                    : [1.4, 1]
                    : 1,
                  opacity: breathActive ? 1 : 0.4
                }}
                transition={{
                  duration: breathActive
                    ? breathingSteps[breathStep].duration
                    : 0.3,
                  ease: "easeInOut"
                }}
                style={{
                  width: 180, height: 180, borderRadius: "50%",
                  background: `radial-gradient(circle, ${breathingSteps[breathStep].color}22, ${breathingSteps[breathStep].color}08)`,
                  border: `2px solid ${breathingSteps[breathStep].color}44`,
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  boxShadow: breathActive
                    ? `0 0 60px ${breathingSteps[breathStep].color}20`
                    : "none"
                }}>
                <div>
                  <div style={{
                    fontSize: 32, marginBottom: 8
                  }}>
                    {breathStep === 0 ? "🌬" : breathStep === 1 ? "⏸" : "😮‍💨"}
                  </div>
                  <div style={{
                    color: breathingSteps[breathStep].color,
                    fontSize: 16, fontWeight: 600
                  }}>
                    {breathActive
                      ? breathingSteps[breathStep].label
                      : "Ready"}
                  </div>
                  <div style={{
                    color: "#3a3a52", fontSize: 12, marginTop: 4
                  }}>
                    {breathActive
                      ? `${breathingSteps[breathStep].duration}s`
                      : "tap to start"}
                  </div>
                </div>
              </motion.div>
            </div>

            {breathCount > 0 && (
              <p style={{
                color: "#6b7a9d", fontSize: 14, marginBottom: 24
              }}>
                {breathCount} {breathCount === 1 ? "breath" : "breaths"} completed 🌿
              </p>
            )}

            <button
              onClick={() => {
                if (breathActive) {
                  setBreathActive(false);
                  clearTimeout(breathTimer.current);
                  setBreathStep(0);
                } else {
                  setBreathCount(0);
                  setBreathActive(true);
                }
              }}
              style={{
                padding: "14px 36px", borderRadius: 24,
                background: breathActive
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(79,156,249,0.12)",
                border: breathActive
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(79,156,249,0.25)",
                color: breathActive ? "#6b7a9d" : "#4f9cf9",
                cursor: "pointer", fontSize: 15, fontWeight: 600
              }}>
              {breathActive ? "Stop" : "Start breathing"}
            </button>

            <p style={{
              marginTop: 40, color: "#3a3a52",
              fontSize: 12, maxWidth: 280, lineHeight: 1.7
            }}>
              Breathe in for 4 seconds, hold for 4,
              breathe out for 6. Repeat until calm.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}