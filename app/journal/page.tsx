"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Trash2, X, Feather, Sparkles, TrendingUp } from "lucide-react";
import BottomNav from "../components/BottomNav";

interface Entry {
  id: string;
  content: string;
  created_at: string;
  ai_summary?: string;
}

interface JournalInsights {
  moodTrend: string;
  triggers: string[];
  habits: string[];
  weeklySummary: string;
}

type Tab = "entries" | "insights";

export default function JournalPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [tab, setTab] = useState<Tab>("entries");
  const [writing, setWriting] = useState(false);
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [insights, setInsights] = useState<JournalInsights | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mindease_journal");
      if (saved) setEntries(JSON.parse(saved));
    } catch { localStorage.removeItem("mindease_journal"); }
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
        body: JSON.stringify({ content: text }),
      });
      const data = await response.json();
      return data.insight;
    } catch { return null; }
    finally { setAnalyzing(false); }
  }

  async function saveEntry() {
    if (!content.trim()) return;
    setSaving(true);
    const insight = await getAiInsight(content);
    const newEntry: Entry = {
      id: Date.now().toString(),
      content: content.trim(),
      created_at: new Date().toISOString(),
      ai_summary: insight || undefined,
    };
    saveEntries([newEntry, ...entries]);
    setContent(""); setWriting(false); setSaving(false);
  }

  function deleteEntry(id: string) {
    saveEntries(entries.filter(e => e.id !== id));
    if (selectedEntry?.id === id) setSelectedEntry(null);
  }

  async function analyzeJournal() {
    if (entries.length === 0) return;
    setInsightsLoading(true);
    try {
      const res = await fetch("/api/journal-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries }),
      });
      const data = await res.json();
      setInsights(data);
    } catch { setInsights({ moodTrend: "Could not analyze entries.", triggers: [], habits: [], weeklySummary: "Please try again in a moment." }); }
    setInsightsLoading(false);
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  }
  function formatTime(d: string) {
    return new Date(d).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  }
  function wordCount(t: string) { return t.trim().split(/\s+/).filter(Boolean).length; }

  return (
    <main style={{ background: "var(--bg-main)", minHeight: "100vh", position: "relative", overflow: "hidden", paddingBottom: 120 }}>
      <div className="blob blob-teal" style={{ width: 300, height: 300, top: -80, right: -80 }} />
      <div className="blob blob-green" style={{ width: 250, height: 250, bottom: 200, left: -60 }} />

      {/* Header */}
      <div style={{
        padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid var(--border-subtle)", position: "sticky", top: 0, zIndex: 10,
        background: "rgba(245, 247, 245, 0.9)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => router.push("/dashboard")} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: 18, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)" }}>My Journal</h1>
            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{entries.length} {entries.length === 1 ? "entry" : "entries"}</p>
          </div>
        </div>
        <button onClick={() => setWriting(true)} className="btn btn-primary btn-sm" style={{ gap: 6 }}>
          <Feather size={14} /> New entry
        </button>
      </div>

      {/* Tab bar */}
      <div style={{
        display: "flex", gap: 0, borderBottom: "1px solid var(--border-subtle)",
        background: "rgba(245, 247, 245, 0.9)", position: "sticky", top: 65, zIndex: 9,
      }}>
        {([
          { id: "entries" as Tab, label: "📖 Entries" },
          { id: "insights" as Tab, label: "✨ AI Insights" },
        ]).map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: "12px 16px", background: "none", border: "none",
            cursor: "pointer", fontSize: 13, fontWeight: tab === t.id ? 700 : 500,
            color: tab === t.id ? "var(--primary)" : "var(--text-muted)",
            fontFamily: "var(--font-body)",
            borderBottom: tab === t.id ? "2px solid var(--primary)" : "2px solid transparent",
            transition: "all 0.2s",
          }}>{t.label}</button>
        ))}
      </div>

      <div className="container-narrow" style={{ paddingTop: 20, position: "relative", zIndex: 1 }}>

        {/* ── ENTRIES TAB ── */}
        {tab === "entries" && (
          <>
            {entries.length === 0 && !writing && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", paddingTop: 80 }}>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ fontSize: 64, marginBottom: 20 }}>📖</motion.div>
                <h2 style={{ fontSize: 22, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)", marginBottom: 10 }}>Your journal is empty</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 28, maxWidth: 300, margin: "0 auto 28px" }}>
                  Writing helps you understand yourself better. Start with how you&apos;re feeling right now.
                </p>
                <button onClick={() => setWriting(true)} className="btn btn-primary">Write your first entry ✍️</button>
              </motion.div>
            )}

            <AnimatePresence>
              {writing && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                  className="card" style={{ padding: 24, marginBottom: 20, borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-lg)" }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                    <div style={{ color: "var(--text-secondary)", fontSize: 13, fontWeight: 500 }}>
                      {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                    </div>
                    <button onClick={() => { setWriting(false); setContent(""); }} className="btn btn-icon" style={{ width: 32, height: 32, borderRadius: 8 }}>
                      <X size={16} />
                    </button>
                  </div>
                  <textarea
                    autoFocus value={content} onChange={e => setContent(e.target.value)}
                    placeholder="What's on your mind? Write freely — this is just for you..."
                    style={{ width: "100%", minHeight: 200, background: "none", border: "none", color: "var(--text-primary)", fontSize: 16, lineHeight: 1.75, resize: "none", outline: "none", fontFamily: "inherit", padding: 0 }}
                  />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 16, borderTop: "1px solid var(--border-subtle)" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{wordCount(content)} words</span>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={() => { setWriting(false); setContent(""); }} className="btn btn-ghost btn-sm">Cancel</button>
                      <button onClick={saveEntry} disabled={saving || !content.trim()} className="btn btn-primary btn-sm">
                        {saving ? "Saving..." : analyzing ? "Analyzing..." : "Save entry ✓"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {entries.map((entry, i) => (
                <motion.div key={entry.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="card card-hover" style={{ padding: 22, borderRadius: "var(--radius-lg)", cursor: "pointer" }}
                  onClick={() => setSelectedEntry(selectedEntry?.id === entry.id ? null : entry)}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                    <div>
                      <div style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600, marginBottom: 2, fontFamily: "var(--font-accent)" }}>{formatDate(entry.created_at)}</div>
                      <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{formatTime(entry.created_at)} · {wordCount(entry.content)} words</div>
                    </div>
                    <button onClick={e => { e.stopPropagation(); deleteEntry(entry.id); }} className="btn btn-icon" style={{ width: 32, height: 32, borderRadius: 8, color: "var(--text-muted)" }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.65, display: "-webkit-box", WebkitLineClamp: selectedEntry?.id === entry.id ? undefined : 3, WebkitBoxOrient: "vertical", overflow: selectedEntry?.id === entry.id ? "visible" : "hidden" }}>
                    {entry.content}
                  </p>
                  <AnimatePresence>
                    {selectedEntry?.id === entry.id && entry.ai_summary && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                        style={{ marginTop: 14, padding: "12px 14px", background: "var(--primary-subtle)", border: "1px solid rgba(45,139,95,0.15)", borderRadius: "var(--radius-md)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                          <span style={{ fontSize: 13 }}>🌿</span>
                          <span style={{ color: "var(--primary)", fontSize: 11, fontWeight: 600, fontFamily: "var(--font-accent)" }}>AI insight</span>
                        </div>
                        <p style={{ color: "var(--text-primary)", fontSize: 13, lineHeight: 1.65 }}>{entry.ai_summary}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div style={{ marginTop: 10, color: "var(--text-muted)", fontSize: 12, fontWeight: 500 }}>
                    {selectedEntry?.id === entry.id ? "↑ Tap to collapse" : "↓ Tap to expand"}
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* ── INSIGHTS TAB ── */}
        {tab === "insights" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            {entries.length === 0 ? (
              <div style={{ textAlign: "center", paddingTop: 80 }}>
                <div style={{ fontSize: 56, marginBottom: 20 }}>📊</div>
                <h2 style={{ fontSize: 20, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)", marginBottom: 10 }}>No entries to analyze</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>Write a few journal entries first, then come back here for AI-powered insights.</p>
              </div>
            ) : (
              <>
                {/* Analyze button */}
                <div className="card" style={{ padding: "18px 20px", marginBottom: 20, borderRadius: "var(--radius-lg)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)", fontFamily: "var(--font-accent)", marginBottom: 3 }}>AI Pattern Analysis</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Analyzes your last {Math.min(entries.length, 10)} entries for trends & triggers</div>
                  </div>
                  <button onClick={analyzeJournal} disabled={insightsLoading} className="btn btn-primary btn-sm" style={{ gap: 6, flexShrink: 0 }}>
                    {insightsLoading ? (
                      <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Sparkles size={14} /></motion.div> Analyzing...</>
                    ) : (
                      <><TrendingUp size={14} /> {insights ? "Re-analyze" : "Analyze my journal"}</>
                    )}
                  </button>
                </div>

                {!insights && !insightsLoading && (
                  <div style={{ textAlign: "center", paddingTop: 40, color: "var(--text-muted)", fontSize: 14 }}>
                    Click &ldquo;Analyze my journal&rdquo; and MindEase AI will find patterns in your entries.
                  </div>
                )}

                {insights && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {/* Mood trend */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 20, borderRadius: "var(--radius-lg)", borderColor: "rgba(45,139,95,0.2)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                        <span style={{ fontSize: 18 }}>📈</span>
                        <span style={{ fontWeight: 700, fontSize: 14, color: "var(--primary)", fontFamily: "var(--font-accent)" }}>Mood Trend</span>
                      </div>
                      <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65 }}>{insights.moodTrend}</p>
                    </motion.div>

                    {/* Stress triggers */}
                    {insights.triggers.length > 0 && (
                      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card" style={{ padding: 20, borderRadius: "var(--radius-lg)", borderColor: "rgba(232,115,74,0.2)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <span style={{ fontSize: 18 }}>⚡</span>
                          <span style={{ fontWeight: 700, fontSize: 14, color: "var(--accent-coral)", fontFamily: "var(--font-accent)" }}>Stress Triggers Detected</span>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {insights.triggers.map((t, i) => (
                            <span key={i} style={{ padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: 12, fontWeight: 600, background: "var(--accent-coral-subtle)", color: "var(--accent-coral)", border: "1px solid rgba(232,115,74,0.2)" }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Positive habits */}
                    {insights.habits.length > 0 && (
                      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card" style={{ padding: 20, borderRadius: "var(--radius-lg)", borderColor: "rgba(58,186,180,0.2)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <span style={{ fontSize: 18 }}>🌱</span>
                          <span style={{ fontWeight: 700, fontSize: 14, color: "var(--accent-teal)", fontFamily: "var(--font-accent)" }}>Positive Habits Noticed</span>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {insights.habits.map((h, i) => (
                            <span key={i} style={{ padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: 12, fontWeight: 600, background: "var(--accent-teal-subtle)", color: "var(--accent-teal)", border: "1px solid rgba(58,186,180,0.2)" }}>
                              {h}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Weekly summary */}
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card card-green" style={{ padding: 20, borderRadius: "var(--radius-lg)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                        <span style={{ fontSize: 18 }}>🌿</span>
                        <span style={{ fontWeight: 700, fontSize: 14, color: "var(--primary)", fontFamily: "var(--font-accent)" }}>Wellbeing Summary</span>
                        <div className="badge badge-green" style={{ marginLeft: "auto", fontSize: 10 }}>AI Insights</div>
                      </div>
                      <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7 }}>{insights.weeklySummary}</p>
                    </motion.div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}