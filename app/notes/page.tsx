"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles, Copy, Check, RotateCcw } from "lucide-react";
import BottomNav from "../components/BottomNav";

type Mode = "summary" | "concepts" | "flashcards" | "quiz";

interface Flashcard { q: string; a: string; }
interface QuizQuestion { q: string; options: string[]; answer: string; explanation: string; }

function parseFlashcards(text: string): Flashcard[] {
  const cards: Flashcard[] = [];
  const blocks = text.split(/CARD\s+\d+:/i).filter(Boolean);
  for (const block of blocks) {
    const qMatch = block.match(/Q:\s*([\s\S]+?)(?=\nA:|$)/i);
    const aMatch = block.match(/A:\s*([^\n]+)/i);
    if (qMatch && aMatch) cards.push({ q: qMatch[1].trim(), a: aMatch[1].trim() });
  }
  return cards.length > 0 ? cards : [];
}

function parseQuiz(text: string): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const blocks = text.split(/Q\d+:/i).filter(Boolean);
  for (const block of blocks) {
    const lines = block.trim().split("\n").filter(Boolean);
    if (lines.length < 5) continue;
    const q = lines[0].trim();
    const opts = lines.slice(1, 5).map(l => l.replace(/^[A-D]\)\s*/, "").trim());
    const ansMatch = block.match(/Answer:\s*([A-D])/i);
    const expMatch = block.match(/Explanation:\s*(.+)/i);
    if (ansMatch) {
      questions.push({
        q,
        options: opts,
        answer: ansMatch[1].toUpperCase(),
        explanation: expMatch ? expMatch[1].trim() : "",
      });
    }
  }
  return questions;
}

const TABS: { id: Mode; label: string; icon: string }[] = [
  { id: "summary", label: "Summary", icon: "📝" },
  { id: "concepts", label: "Key Concepts", icon: "💡" },
  { id: "flashcards", label: "Flashcards", icon: "🃏" },
  { id: "quiz", label: "Quiz", icon: "❓" },
];

export default function NotesPage() {
  const router = useRouter();
  const [notes, setNotes] = useState("");
  const [mode, setMode] = useState<Mode>("summary");
  const [results, setResults] = useState<Record<Mode, string>>({ summary: "", concepts: "", flashcards: "", quiz: "" });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [selected, setSelected] = useState<Record<number, string>>({});

  async function generate() {
    if (!notes.trim()) return;
    setLoading(true);
    setFlipped({});
    setSelected({});
    try {
      const res = await fetch("/api/notes-summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes, mode }),
      });
      const data = await res.json();
      setResults(prev => ({ ...prev, [mode]: data.result || "" }));
    } catch {
      setResults(prev => ({ ...prev, [mode]: "Could not process notes. Make sure Ollama is running." }));
    }
    setLoading(false);
  }

  function copyResult() {
    navigator.clipboard.writeText(results[mode]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const currentResult = results[mode];
  const flashcards = mode === "flashcards" && currentResult ? parseFlashcards(currentResult) : [];
  const quiz = mode === "quiz" && currentResult ? parseQuiz(currentResult) : [];

  return (
    <main style={{ background: "var(--bg-main)", minHeight: "100vh", paddingBottom: 120, position: "relative", overflow: "hidden" }}>
      <div className="blob blob-teal" style={{ width: 300, height: 300, top: -80, right: -80 }} />
      <div className="blob blob-sage" style={{ width: 250, height: 250, bottom: 200, left: -60 }} />

      {/* Header */}
      <div style={{
        padding: "14px 20px", display: "flex", alignItems: "center", gap: 12,
        borderBottom: "1px solid var(--border-subtle)", position: "sticky", top: 0, zIndex: 10,
        background: "rgba(245, 247, 245, 0.92)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      }}>
        <button onClick={() => router.push("/dashboard")} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 style={{ fontSize: 18, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)" }}>Note Summarizer</h1>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Paste lecture notes • Gemma 4 on-device</p>
        </div>
      </div>

      <div className="container-narrow" style={{ paddingTop: 20, position: "relative", zIndex: 1 }}>

        {/* Notes input */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 20, marginBottom: 16, borderRadius: "var(--radius-lg)" }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 10, fontFamily: "var(--font-accent)" }}>
            Paste your lecture notes below
          </p>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Paste your lecture notes, textbook excerpts, or any study material here...&#10;&#10;Gemma 4 will summarize it, extract key concepts, make flashcards, and create quiz questions — all privately on your device."
            rows={7}
            style={{
              width: "100%", resize: "vertical", background: "none", border: "none",
              color: "var(--text-primary)", fontSize: 14, lineHeight: 1.7,
              outline: "none", fontFamily: "inherit", padding: 0, minHeight: 140,
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
              {notes.trim().split(/\s+/).filter(Boolean).length} words
            </span>
            {notes.trim() && (
              <button onClick={() => setNotes("")} className="btn btn-ghost btn-sm" style={{ fontSize: 12 }}>Clear</button>
            )}
          </div>
        </motion.div>

        {/* Mode tabs */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          style={{ display: "flex", gap: 8, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "9px 16px",
                borderRadius: "var(--radius-full)", fontSize: 13, fontWeight: 600, cursor: "pointer",
                fontFamily: "var(--font-body)", whiteSpace: "nowrap", flexShrink: 0,
                background: mode === tab.id ? "linear-gradient(135deg, var(--primary), var(--primary-dark))" : "var(--bg-card)",
                color: mode === tab.id ? "white" : "var(--text-secondary)",
                border: mode === tab.id ? "none" : "1px solid var(--border-light)",
                boxShadow: mode === tab.id ? "var(--shadow-primary)" : "var(--shadow-xs)",
                transition: "all 0.2s ease",
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Generate button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          onClick={generate}
          disabled={loading || !notes.trim()}
          className="btn btn-primary"
          style={{ width: "100%", marginBottom: 20, gap: 10, justifyContent: "center" }}
        >
          {loading ? (
            <>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <Sparkles size={18} />
              </motion.div>
              Gemma is analyzing your notes...
            </>
          ) : (
            <><Sparkles size={18} /> Generate {TABS.find(t => t.id === mode)?.label}</>
          )}
        </motion.button>

        {/* Results */}
        <AnimatePresence mode="wait">
          {currentResult && !loading && (
            <motion.div key={mode} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {/* Summary & Concepts — plain text */}
              {(mode === "summary" || mode === "concepts") && (
                <div className="card" style={{ padding: 22, borderRadius: "var(--radius-xl)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>
                      {TABS.find(t => t.id === mode)?.icon} {TABS.find(t => t.id === mode)?.label}
                    </span>
                    <button onClick={copyResult} className="btn btn-secondary btn-sm" style={{ gap: 5 }}>
                      {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
                    </button>
                  </div>
                  <div>
                    {currentResult.split("\n").map((line, i) => {
                      const bold = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
                      return (
                        <p key={i} dangerouslySetInnerHTML={{ __html: bold }} style={{
                          fontSize: 14, lineHeight: 1.75, color: "var(--text-secondary)",
                          marginBottom: line.trim() ? 8 : 4,
                        }} />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Flashcards */}
              {mode === "flashcards" && (
                <div>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 14, textAlign: "center" }}>
                    Tap a card to reveal the answer
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {flashcards.length > 0 ? flashcards.map((card, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => setFlipped(prev => ({ ...prev, [i]: !prev[i] }))}
                        className="card card-interactive"
                        style={{
                          padding: 20, borderRadius: "var(--radius-lg)", cursor: "pointer",
                          borderColor: flipped[i] ? "rgba(45, 139, 95, 0.3)" : "var(--border-light)",
                          background: flipped[i] ? "linear-gradient(135deg, #FFFFFF, rgba(45,139,95,0.04))" : "var(--bg-card)",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--primary)", marginBottom: 6, fontFamily: "var(--font-accent)", letterSpacing: "0.5px" }}>
                              CARD {i + 1}
                            </div>
                            <p style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.6, fontWeight: 600 }}>{card.q}</p>
                            <AnimatePresence>
                              {flipped[i] && (
                                <motion.p
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  style={{
                                    marginTop: 10, paddingTop: 10, borderTop: "1px dashed var(--border-light)",
                                    fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65,
                                  }}
                                >{card.a}</motion.p>
                              )}
                            </AnimatePresence>
                          </div>
                          <RotateCcw size={14} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                        </div>
                      </motion.div>
                    )) : (
                      <div className="card" style={{ padding: 24, textAlign: "center" }}>
                        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
                          {currentResult}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Quiz */}
              {mode === "quiz" && (
                <div>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 14, textAlign: "center" }}>
                    Select an answer to check yourself
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {quiz.length > 0 ? quiz.map((question, qi) => (
                      <motion.div
                        key={qi}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: qi * 0.05 }}
                        className="card"
                        style={{ padding: 20, borderRadius: "var(--radius-lg)" }}
                      >
                        <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.6, marginBottom: 12 }}>
                          Q{qi + 1}: {question.q}
                        </p>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          {question.options.map((opt, oi) => {
                            const letter = ["A", "B", "C", "D"][oi];
                            const isSelected = selected[qi] === letter;
                            const isCorrect = letter === question.answer;
                            const showResult = !!selected[qi];
                            return (
                              <button
                                key={oi}
                                onClick={() => !selected[qi] && setSelected(prev => ({ ...prev, [qi]: letter }))}
                                style={{
                                  display: "flex", alignItems: "center", gap: 10,
                                  padding: "10px 14px", borderRadius: "var(--radius-md)",
                                  fontSize: 13, textAlign: "left", cursor: selected[qi] ? "default" : "pointer",
                                  fontFamily: "var(--font-body)", transition: "all 0.2s",
                                  background: showResult
                                    ? isCorrect ? "rgba(45, 139, 95, 0.1)" : isSelected ? "rgba(212, 85, 85, 0.08)" : "var(--bg-soft)"
                                    : "var(--bg-soft)",
                                  border: showResult
                                    ? isCorrect ? "1.5px solid var(--primary)" : isSelected ? "1.5px solid #D45555" : "1px solid var(--border-light)"
                                    : "1px solid var(--border-light)",
                                  color: showResult && isCorrect ? "var(--primary)" : showResult && isSelected ? "#D45555" : "var(--text-primary)",
                                }}
                              >
                                <span style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700,
                                  background: showResult ? isCorrect ? "var(--primary)" : isSelected ? "#D45555" : "var(--border-light)" : "var(--border-light)",
                                  color: showResult && (isCorrect || isSelected) ? "white" : "var(--text-muted)",
                                }}>{letter}</span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {selected[qi] && question.explanation && (
                          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{
                            marginTop: 10, padding: "10px 12px", borderRadius: "var(--radius-sm)",
                            background: "var(--primary-subtle)", border: "1px solid rgba(45,139,95,0.12)",
                            fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6,
                          }}>
                            💡 {question.explanation}
                          </motion.p>
                        )}
                      </motion.div>
                    )) : (
                      <div className="card" style={{ padding: 24, textAlign: "center" }}>
                        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{currentResult}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </main>
  );
}
