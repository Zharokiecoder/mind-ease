"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Moon, Wind, Heart } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const breathingSteps = [
  { label: "Breathe in", duration: 4, color: "#4ADE80" },
  { label: "Hold", duration: 4, color: "#5CCDC8" },
  { label: "Breathe out", duration: 6, color: "#7BAE8E" },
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
  const breathTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Generate random star positions once
  const stars = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      size: Math.random() * 2 + 1,
    })), []);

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
    return () => { if (breathTimer.current) clearTimeout(breathTimer.current); };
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
    <main className="late-night" style={{
      background: "var(--night-bg)",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Starfield */}
      <div className="night-stars">
        {stars.map(star => (
          <div
            key={star.id}
            className="night-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Ambient deep orbs */}
      <div style={{
        position: "fixed", width: 350, height: 350,
        borderRadius: "50%", background: "#0A3D2A",
        top: -120, right: -120, filter: "blur(100px)",
        opacity: 0.15, pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", width: 280, height: 280,
        borderRadius: "50%", background: "#4ADE80",
        bottom: -100, left: -100, filter: "blur(90px)",
        opacity: 0.06, pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{
        padding: "14px 20px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid var(--night-border)",
        background: "rgba(10, 31, 20, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        flexShrink: 0, position: "relative", zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => mode !== "home" ? setMode("home") : router.push("/dashboard")}
            style={{
              background: "var(--night-surface)",
              border: "1px solid var(--night-border)",
              borderRadius: 10, padding: 6,
              cursor: "pointer", color: "var(--night-text-secondary)",
              display: "flex", alignItems: "center",
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Moon size={18} color="#4ADE80" />
            <span style={{
              fontWeight: 400, fontSize: 18,
              fontFamily: "var(--font-heading)",
              color: "var(--night-text)",
            }}>Late Night Mode</span>
          </div>
        </div>

        {/* Mode switcher */}
        {mode !== "home" && (
          <div style={{ display: "flex", gap: 6 }}>
            <button
              onClick={() => setMode("chat")}
              style={{
                padding: "6px 14px", borderRadius: 20,
                background: mode === "chat"
                  ? "rgba(74, 222, 128, 0.12)"
                  : "var(--night-surface)",
                border: mode === "chat"
                  ? "1px solid rgba(74, 222, 128, 0.25)"
                  : "1px solid var(--night-border)",
                color: mode === "chat" ? "#4ADE80" : "var(--night-text-secondary)",
                cursor: "pointer", fontSize: 12, fontWeight: 500,
                fontFamily: "var(--font-body)",
              }}
            >
              💬 Talk
            </button>
            <button
              onClick={() => setMode("breathing")}
              style={{
                padding: "6px 14px", borderRadius: 20,
                background: mode === "breathing"
                  ? "rgba(123, 174, 142, 0.08)"
                  : "var(--night-surface)",
                border: mode === "breathing"
                  ? "1px solid rgba(123, 174, 142, 0.2)"
                  : "1px solid var(--night-border)",
                color: mode === "breathing" ? "#7BAE8E" : "var(--night-text-secondary)",
                cursor: "pointer", fontSize: 12, fontWeight: 500,
                fontFamily: "var(--font-body)",
              }}
            >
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
              padding: "40px 24px", textAlign: "center",
              position: "relative", zIndex: 1,
            }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ fontSize: 80, marginBottom: 32 }}
            >
              🌙
            </motion.div>

            <h1 style={{
              fontSize: 34,
              fontFamily: "var(--font-heading)",
              fontWeight: 400,
              color: "var(--night-text)",
              marginBottom: 14, lineHeight: 1.2,
            }}>
              Can&apos;t sleep?
            </h1>

            <p style={{
              color: "var(--night-text-secondary)", fontSize: 17,
              lineHeight: 1.75, marginBottom: 48,
              maxWidth: 320,
            }}>
              MindEase is here for those heavy nights.
              You don&apos;t have to lie there alone.
            </p>

            {/* Options */}
            <div style={{
              display: "flex", flexDirection: "column",
              gap: 14, width: "100%", maxWidth: 360,
            }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("chat")}
                style={{
                  padding: "20px 24px", borderRadius: 20,
                  background: "var(--night-surface)",
                  border: "1px solid rgba(74, 222, 128, 0.12)",
                  cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16,
                  position: "relative", overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: "rgba(74, 222, 128, 0.1)",
                  border: "1px solid rgba(74, 222, 128, 0.15)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", flexShrink: 0,
                }}>
                  <Heart size={22} color="#4ADE80" />
                </div>
                <div>
                  <div style={{
                    color: "var(--night-text)", fontWeight: 600,
                    fontSize: 16, marginBottom: 4,
                    fontFamily: "var(--font-accent)",
                  }}>
                    Talk it out
                  </div>
                  <div style={{ color: "var(--night-text-secondary)", fontSize: 13 }}>
                    I&apos;m here to listen, no matter the hour
                  </div>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("breathing")}
                style={{
                  padding: "20px 24px", borderRadius: 20,
                  background: "var(--night-surface)",
                  border: "1px solid rgba(123, 174, 142, 0.1)",
                  cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16,
                  position: "relative", overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: "rgba(123, 174, 142, 0.08)",
                  border: "1px solid rgba(123, 174, 142, 0.12)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", flexShrink: 0,
                }}>
                  <Wind size={22} color="#7BAE8E" />
                </div>
                <div>
                  <div style={{
                    color: "var(--night-text)", fontWeight: 600,
                    fontSize: 16, marginBottom: 4,
                    fontFamily: "var(--font-accent)",
                  }}>
                    Breathing exercise
                  </div>
                  <div style={{ color: "var(--night-text-secondary)", fontSize: 13 }}>
                    Calm your body and quiet your mind
                  </div>
                </div>
              </motion.button>
            </div>

            <p style={{
              marginTop: 52, color: "rgba(90, 138, 110, 0.5)",
              fontSize: 14, fontStyle: "italic",
              fontFamily: "var(--font-heading)",
            }}>
              &quot;You don&apos;t have to be okay all the time.
              You just have to keep going.&quot;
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
              flexDirection: "column", overflow: "hidden",
            }}
          >
            {/* Messages */}
            <div style={{
              flex: 1, overflowY: "auto",
              padding: "20px 16px",
              display: "flex", flexDirection: "column", gap: 14,
              position: "relative", zIndex: 1,
            }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={`${msg.role}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                    alignItems: "flex-end", gap: 10,
                  }}
                >
                  {msg.role === "assistant" && (
                    <div style={{
                      width: 32, height: 32, borderRadius: 10,
                      background: "rgba(74, 222, 128, 0.12)",
                      border: "1px solid rgba(74, 222, 128, 0.15)",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 14,
                      flexShrink: 0,
                    }}>🌙</div>
                  )}
                  <div style={{
                    maxWidth: "72%", padding: "14px 18px",
                    borderRadius: msg.role === "user"
                      ? "20px 20px 4px 20px"
                      : "20px 20px 20px 4px",
                    background: msg.role === "user"
                      ? "rgba(74, 222, 128, 0.15)"
                      : "var(--night-surface)",
                    border: msg.role === "user"
                      ? "1px solid rgba(74, 222, 128, 0.25)"
                      : "1px solid var(--night-border)",
                    fontSize: 14, color: "var(--night-text)",
                    lineHeight: 1.65,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  }}>
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div style={{
                      width: 32, height: 32, borderRadius: 10,
                      background: "var(--night-surface)",
                      border: "1px solid var(--night-border)",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 14,
                      flexShrink: 0,
                    }}>😔</div>
                  )}
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ display: "flex", alignItems: "flex-end", gap: 10 }}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 10,
                    background: "rgba(74, 222, 128, 0.12)",
                    border: "1px solid rgba(74, 222, 128, 0.15)",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 14,
                  }}>🌙</div>
                  <div style={{
                    padding: "14px 18px",
                    borderRadius: "20px 20px 20px 4px",
                    background: "var(--night-surface)",
                    border: "1px solid var(--night-border)",
                    display: "flex", gap: 5,
                  }}>
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.2, repeat: Infinity,
                          delay: i * 0.2,
                        }}
                        style={{
                          width: 7, height: 7, borderRadius: "50%",
                          background: "#4ADE80",
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div style={{
              padding: "12px 16px 24px",
              borderTop: "1px solid var(--night-border)",
              background: "rgba(10, 31, 20, 0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}>
              <div style={{
                display: "flex", gap: 10,
                maxWidth: 720, margin: "0 auto",
                alignItems: "flex-end",
              }}>
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tell me what's on your mind..."
                  rows={1}
                  style={{
                    flex: 1, resize: "none",
                    background: "var(--night-surface)",
                    border: "1px solid var(--night-border)",
                    borderRadius: 18, padding: "12px 16px",
                    color: "var(--night-text)", fontSize: 14,
                    lineHeight: 1.5, outline: "none",
                    maxHeight: 120, fontFamily: "inherit",
                    transition: "border-color 0.25s",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(74, 222, 128, 0.3)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--night-border)";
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
                      ? "rgba(74, 222, 128, 0.2)"
                      : "var(--night-surface)",
                    border: input.trim() && !loading
                      ? "1px solid rgba(74, 222, 128, 0.35)"
                      : "1px solid var(--night-border)",
                    cursor: input.trim() && !loading
                      ? "pointer" : "not-allowed",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0,
                    transition: "all 0.25s",
                    boxShadow: input.trim() && !loading
                      ? "0 4px 16px rgba(74, 222, 128, 0.15)" : "none",
                  }}
                >
                  <Send size={18} color={
                    input.trim() && !loading ? "#4ADE80" : "var(--night-text-secondary)"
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
              textAlign: "center", position: "relative", zIndex: 1,
            }}
          >
            <p style={{
              color: "var(--night-text-secondary)", fontSize: 14,
              marginBottom: 48,
            }}>
              4-4-6 breathing — proven to calm your nervous system
            </p>

            {/* Breathing circle */}
            <div style={{ position: "relative", marginBottom: 48 }}>
              {/* Outer glow ring */}
              <motion.div
                animate={{
                  scale: breathActive
                    ? breathStep === 0 ? [1, 1.5]
                    : breathStep === 1 ? 1.5
                    : [1.5, 1]
                    : 1,
                  opacity: breathActive ? [0.15, 0.3, 0.15] : 0.05,
                }}
                transition={{
                  duration: breathActive
                    ? breathingSteps[breathStep].duration
                    : 2,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  inset: -30,
                  borderRadius: "50%",
                  border: `2px solid ${breathingSteps[breathStep].color}`,
                  pointerEvents: "none",
                }}
              />

              <motion.div
                animate={{
                  scale: breathActive
                    ? breathStep === 0 ? [1, 1.4]
                    : breathStep === 1 ? 1.4
                    : [1.4, 1]
                    : 1,
                  opacity: breathActive ? 1 : 0.5,
                }}
                transition={{
                  duration: breathActive
                    ? breathingSteps[breathStep].duration
                    : 0.3,
                  ease: "easeInOut",
                }}
                style={{
                  width: 200, height: 200, borderRadius: "50%",
                  background: `radial-gradient(circle, ${breathingSteps[breathStep].color}18, ${breathingSteps[breathStep].color}06)`,
                  border: `2px solid ${breathingSteps[breathStep].color}35`,
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  boxShadow: breathActive
                    ? `0 0 80px ${breathingSteps[breathStep].color}20`
                    : "none",
                }}
              >
                <div>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>
                    {breathStep === 0 ? "🌬" : breathStep === 1 ? "⏸" : "😮‍💨"}
                  </div>
                  <div style={{
                    color: breathingSteps[breathStep].color,
                    fontSize: 17, fontWeight: 600,
                    fontFamily: "var(--font-accent)",
                  }}>
                    {breathActive
                      ? breathingSteps[breathStep].label
                      : "Ready"}
                  </div>
                  <div style={{
                    color: "var(--night-text-secondary)", fontSize: 12,
                    marginTop: 4, opacity: 0.6,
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
                color: "var(--night-text-secondary)", fontSize: 14,
                marginBottom: 24,
              }}>
                {breathCount} {breathCount === 1 ? "breath" : "breaths"} completed 🌿
              </p>
            )}

            <button
              onClick={() => {
                if (breathActive) {
                  setBreathActive(false);
                  if (breathTimer.current) clearTimeout(breathTimer.current);
                  setBreathStep(0);
                } else {
                  setBreathCount(0);
                  setBreathActive(true);
                }
              }}
              style={{
                padding: "14px 40px", borderRadius: 24,
                background: breathActive
                  ? "var(--night-surface)"
                  : "rgba(74, 222, 128, 0.1)",
                border: breathActive
                  ? "1px solid var(--night-border)"
                  : "1px solid rgba(74, 222, 128, 0.25)",
                color: breathActive ? "var(--night-text-secondary)" : "#4ADE80",
                cursor: "pointer", fontSize: 15, fontWeight: 600,
                fontFamily: "var(--font-body)",
                transition: "all 0.25s",
                boxShadow: breathActive ? "none" : "0 4px 20px rgba(74, 222, 128, 0.15)",
              }}
            >
              {breathActive ? "Stop" : "Start breathing"}
            </button>

            <p style={{
              marginTop: 40, color: "var(--night-text-secondary)",
              fontSize: 12, maxWidth: 280, lineHeight: 1.7,
              opacity: 0.5,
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