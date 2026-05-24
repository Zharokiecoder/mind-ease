"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, BookOpen, Trash2, X } from "lucide-react";

interface Entry {
  id: string;
  content: string;
  created_at: string;
  ai_summary?: string;
}

export default function JournalPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [writing, setWriting] = useState(false);
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [aiInsight, setAiInsight] = useState("");

  // Load entries from localStorage for now
  useEffect(() => {
    const saved = localStorage.getItem("mindease_journal");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  function saveEntries(newEntries: Entry[]) {
    setEntries(newEntries);
    localStorage.setItem("mindease_journal", JSON.stringify(newEntries));
  }

  async function getAiInsight(text: string) {
    setAnalyzing(true);
    try {
      const response = await fetch("/api/journal-insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text })
      });
      const data = await response.json();
      return data.insight;
    } catch {
      return null;
    } finally {
      setAnalyzing(false);
    }
  }

  async function saveEntry() {
    if (!content.trim()) return;
    setSaving(true);

    const insight = await getAiInsight(content);

    const newEntry: Entry = {
      id: Date.now().toString(),
      content: content.trim(),
      created_at: new Date().toISOString(),
      ai_summary: insight || undefined
    };

    saveEntries([newEntry, ...entries]);
    setContent("");
    setWriting(false);
    setSaving(false);
  }

  function deleteEntry(id: string) {
    saveEntries(entries.filter(e => e.id !== id));
    if (selectedEntry?.id === id) setSelectedEntry(null);
  }

  function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long", month: "long",
      day: "numeric", year: "numeric"
    });
  }

  function formatTime(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit", minute: "2-digit"
    });
  }

  function getWordCount(text: string) {
    return text.trim().split(/\s+/).filter(Boolean).length;
  }

  return (
    <main style={{
      background: "#12090f", minHeight: "100vh"
    }}>

      {/* Header */}
      <div style={{
        padding: "16px 20px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(233,196,106,0.06)",
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(18,9,15,0.95)",
        backdropFilter: "blur(16px)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => router.push("/dashboard")}
            style={{
              background: "none", border: "none",
              cursor: "pointer", color: "#9d8a96",
              display: "flex", alignItems: "center", padding: 4
            }}>
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{
              fontSize: 18, fontWeight: 700, color: "#fce4ec"
            }}>My Journal</h1>
            <p style={{ fontSize: 12, color: "#6b5a63" }}>
              {entries.length} {entries.length === 1 ? "entry" : "entries"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setWriting(true)}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "linear-gradient(135deg,#c9184a,#e9c46a)",
            border: "none", cursor: "pointer",
            color: "white", fontSize: 13, fontWeight: 600,
            padding: "8px 16px", borderRadius: 20,
            boxShadow: "0 4px 16px rgba(201,24,74,0.3)"
          }}>
          <Plus size={16} />
          New entry
        </button>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px" }}>

        {/* Empty state */}
        {entries.length === 0 && !writing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: "center", paddingTop: 80 }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📖</div>
            <h2 style={{
              fontSize: 20, fontWeight: 700,
              color: "#fce4ec", marginBottom: 8
            }}>
              Your journal is empty
            </h2>
            <p style={{
              color: "#9d8a96", fontSize: 15,
              lineHeight: 1.7, marginBottom: 28,
              maxWidth: 300, margin: "0 auto 28px"
            }}>
              Writing helps you understand yourself better.
              Start with how you're feeling right now.
            </p>
            <button
              onClick={() => setWriting(true)}
              style={{
                background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                border: "none", cursor: "pointer",
                color: "white", fontSize: 15, fontWeight: 600,
                padding: "13px 28px", borderRadius: 20,
                boxShadow: "0 8px 24px rgba(201,24,74,0.3)"
              }}>
              Write your first entry ✍️
            </button>
          </motion.div>
        )}

        {/* Writing mode */}
        <AnimatePresence>
          {writing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                background: "#1c1018",
                border: "1px solid rgba(233,196,106,0.1)",
                borderRadius: 18, padding: 20, marginBottom: 20
              }}>

              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: 14
              }}>
                <div style={{ color: "#9d8a96", fontSize: 13 }}>
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long", month: "long", day: "numeric"
                  })}
                </div>
                <button
                  onClick={() => {
                    setWriting(false);
                    setContent("");
                  }}
                  style={{
                    background: "none", border: "none",
                    cursor: "pointer", color: "#6b5a63"
                  }}>
                  <X size={18} />
                </button>
              </div>

              <textarea
                autoFocus
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="What's on your mind? Write freely — this is just for you..."
                style={{
                  width: "100%", minHeight: 200,
                  background: "none", border: "none",
                  color: "#fce4ec", fontSize: 15,
                  lineHeight: 1.75, resize: "none",
                  outline: "none", fontFamily: "inherit",
                  placeholder: "#6b5a63"
                }}
              />

              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 14,
                borderTop: "1px solid rgba(255,255,255,0.04)"
              }}>
                <span style={{ color: "#4a3a42", fontSize: 12 }}>
                  {getWordCount(content)} words
                </span>

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => {
                      setWriting(false);
                      setContent("");
                    }}
                    style={{
                      padding: "9px 18px", borderRadius: 12,
                      background: "none",
                      border: "1px solid rgba(255,255,255,0.06)",
                      color: "#9d8a96", cursor: "pointer", fontSize: 13
                    }}>
                    Cancel
                  </button>
                  <button
                    onClick={saveEntry}
                    disabled={saving || !content.trim()}
                    style={{
                      padding: "9px 20px", borderRadius: 12,
                      background: content.trim() && !saving
                        ? "linear-gradient(135deg,#c9184a,#e9c46a)"
                        : "#2d1520",
                      border: "none",
                      color: content.trim() && !saving ? "white" : "#6b5a63",
                      cursor: content.trim() && !saving ? "pointer" : "not-allowed",
                      fontSize: 13, fontWeight: 600
                    }}>
                    {saving ? "Saving..." : analyzing ? "Analyzing..." : "Save entry ✓"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Entries list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {entries.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                background: "#1c1018",
                border: "1px solid rgba(233,196,106,0.06)",
                borderRadius: 16, padding: 20,
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
              onClick={() => setSelectedEntry(
                selectedEntry?.id === entry.id ? null : entry
              )}>

              {/* Entry header */}
              <div style={{
                display: "flex", alignItems: "flex-start",
                justifyContent: "space-between", marginBottom: 10
              }}>
                <div>
                  <div style={{
                    color: "#fce4ec", fontSize: 13,
                    fontWeight: 600, marginBottom: 2
                  }}>
                    {formatDate(entry.created_at)}
                  </div>
                  <div style={{ color: "#4a3a42", fontSize: 11 }}>
                    {formatTime(entry.created_at)} ·{" "}
                    {getWordCount(entry.content)} words
                  </div>
                </div>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    deleteEntry(entry.id);
                  }}
                  style={{
                    background: "none", border: "none",
                    cursor: "pointer", color: "#4a3a42",
                    padding: 4, transition: "color 0.2s"
                  }}>
                  <Trash2 size={15} />
                </button>
              </div>

              {/* Preview text */}
              <p style={{
                color: "#9d8a96", fontSize: 14,
                lineHeight: 1.65,
                display: "-webkit-box",
                WebkitLineClamp: selectedEntry?.id === entry.id ? undefined : 3,
                WebkitBoxOrient: "vertical",
                overflow: selectedEntry?.id === entry.id ? "visible" : "hidden"
              }}>
                {entry.content}
              </p>

              {/* AI insight */}
              <AnimatePresence>
                {selectedEntry?.id === entry.id && entry.ai_summary && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{
                      marginTop: 16, padding: "14px 16px",
                      background: "rgba(201,24,74,0.08)",
                      border: "1px solid rgba(201,24,74,0.15)",
                      borderRadius: 12
                    }}>
                    <div style={{
                      display: "flex", alignItems: "center", gap: 6,
                      marginBottom: 8
                    }}>
                      <span style={{ fontSize: 14 }}>🧠</span>
                      <span style={{
                        color: "#ff8fa3", fontSize: 12, fontWeight: 600
                      }}>
                        MindEase insight
                      </span>
                    </div>
                    <p style={{
                      color: "#e8d5da", fontSize: 13, lineHeight: 1.65
                    }}>
                      {entry.ai_summary}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Expand hint */}
              <div style={{
                marginTop: 10, color: "#4a3a42", fontSize: 11
              }}>
                {selectedEntry?.id === entry.id ? "↑ Tap to collapse" : "↓ Tap to expand"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}