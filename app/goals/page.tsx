"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Trash2, Sparkles, Target, X, ChevronDown, ChevronUp } from "lucide-react";
import BottomNav from "../components/BottomNav";

type Category = "Academic" | "Wellbeing" | "Habit";

interface Goal {
  id: string;
  title: string;
  category: Category;
  targetDate: string;
  progress: number;
  note: string;
  coaching: string;
  createdAt: string;
}

const CATEGORY_COLORS: Record<Category, { color: string; bg: string; border: string }> = {
  Academic: { color: "var(--accent-blue)", bg: "var(--accent-blue-subtle)", border: "rgba(74,144,217,0.2)" },
  Wellbeing: { color: "var(--primary)", bg: "var(--primary-subtle)", border: "rgba(45,139,95,0.2)" },
  Habit: { color: "var(--accent-coral)", bg: "var(--accent-coral-subtle)", border: "rgba(232,115,74,0.2)" },
};

export default function GoalsPage() {
  const router = useRouter();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [coaching, setCoaching] = useState<Record<string, string>>({});
  const [loadingCoach, setLoadingCoach] = useState<string | null>(null);

  // New goal form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("Academic");
  const [newDate, setNewDate] = useState("");
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mindease_goals");
      if (saved) setGoals(JSON.parse(saved));
    } catch { localStorage.removeItem("mindease_goals"); }
  }, []);

  function saveGoals(updated: Goal[]) {
    setGoals(updated);
    localStorage.setItem("mindease_goals", JSON.stringify(updated));
  }

  function addGoal() {
    if (!newTitle.trim()) return;
    const goal: Goal = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      category: newCategory,
      targetDate: newDate,
      progress: 0,
      note: newNote.trim(),
      coaching: "",
      createdAt: new Date().toISOString(),
    };
    saveGoals([goal, ...goals]);
    setNewTitle(""); setNewCategory("Academic"); setNewDate(""); setNewNote("");
    setShowForm(false);
  }

  function updateProgress(id: string, progress: number) {
    saveGoals(goals.map(g => g.id === id ? { ...g, progress } : g));
  }

  function deleteGoal(id: string) {
    saveGoals(goals.filter(g => g.id !== id));
    if (expanded === id) setExpanded(null);
  }

  async function getCoaching(goal: Goal) {
    setLoadingCoach(goal.id);
    try {
      const res = await fetch("/api/goal-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal: goal.title, category: goal.category, progress: goal.progress, note: goal.note }),
      });
      const data = await res.json();
      setCoaching(prev => ({ ...prev, [goal.id]: data.coaching || "Could not get coaching right now." }));
    } catch {
      setCoaching(prev => ({ ...prev, [goal.id]: "Could not get coaching right now. Please try again." }));
    }
    setLoadingCoach(null);
  }

  const categoryEmoji: Record<Category, string> = { Academic: "📚", Wellbeing: "🌿", Habit: "⚡" };

  return (
    <main style={{ background: "var(--bg-main)", minHeight: "100vh", paddingBottom: 120, position: "relative", overflow: "hidden" }}>
      <div className="blob blob-green" style={{ width: 300, height: 300, top: -80, right: -80 }} />
      <div className="blob blob-coral" style={{ width: 250, height: 250, bottom: 200, left: -60 }} />

      {/* Header */}
      <div style={{
        padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid var(--border-subtle)", position: "sticky", top: 0, zIndex: 10,
        background: "rgba(245, 247, 245, 0.92)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => router.push("/dashboard")} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: 18, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)" }}>Goal & Habit Coach</h1>
            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>AI-powered goal & habit coaching</p>
          </div>
        </div>
        <button onClick={() => setShowForm(true)} className="btn btn-primary btn-sm" style={{ gap: 6 }}>
          <Plus size={14} /> Add Goal
        </button>
      </div>

      <div className="container-narrow" style={{ paddingTop: 20, position: "relative", zIndex: 1 }}>

        {/* Add Goal Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="card"
              style={{ padding: 22, marginBottom: 20, borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-lg)" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>New Goal</span>
                <button onClick={() => setShowForm(false)} className="btn btn-icon" style={{ width: 30, height: 30, borderRadius: 8 }}>
                  <X size={15} />
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="What do you want to achieve?" style={{ fontSize: 14, padding: "12px 14px", borderRadius: "var(--radius-md)" }} />

                <div style={{ display: "flex", gap: 8 }}>
                  {(["Academic", "Wellbeing", "Habit"] as Category[]).map(cat => {
                    const c = CATEGORY_COLORS[cat];
                    return (
                      <button key={cat} onClick={() => setNewCategory(cat)} style={{
                        flex: 1, padding: "9px 0", borderRadius: "var(--radius-full)", fontSize: 12, fontWeight: 600,
                        cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.2s",
                        background: newCategory === cat ? c.bg : "var(--bg-soft)",
                        color: newCategory === cat ? c.color : "var(--text-muted)",
                        border: newCategory === cat ? `1.5px solid ${c.border}` : "1px solid var(--border-light)",
                      }}>
                        {categoryEmoji[cat]} {cat}
                      </button>
                    );
                  })}
                </div>

                <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)} style={{ fontSize: 14, padding: "12px 14px", borderRadius: "var(--radius-md)" }} />
                <textarea value={newNote} onChange={e => setNewNote(e.target.value)} placeholder="Any context? (optional — helps your coach guide you better)" rows={2} style={{ fontSize: 14, padding: "12px 14px", borderRadius: "var(--radius-md)", resize: "none" }} />

                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => setShowForm(false)} className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: "center" }}>Cancel</button>
                  <button onClick={addGoal} disabled={!newTitle.trim()} className="btn btn-primary btn-sm" style={{ flex: 2, justifyContent: "center" }}>Add Goal ✓</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {goals.length === 0 && !showForm && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", paddingTop: 60 }}>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ fontSize: 60, marginBottom: 20 }}>🎯</motion.div>
            <h2 style={{ fontSize: 22, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)", marginBottom: 10 }}>No goals yet</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 28, maxWidth: 280, margin: "0 auto 28px" }}>
              Set your first academic or wellbeing goal and get personalized AI coaching towards it.
            </p>
            <button onClick={() => setShowForm(true)} className="btn btn-primary">Add your first goal 🎯</button>
          </motion.div>
        )}

        {/* Goals list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {goals.map((goal, i) => {
            const cat = CATEGORY_COLORS[goal.category];
            const isExpanded = expanded === goal.id;
            const coachingText = coaching[goal.id];
            const isLoadingThis = loadingCoach === goal.id;

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card"
                style={{ padding: 20, borderRadius: "var(--radius-lg)", borderColor: cat.border }}
              >
                {/* Goal header */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{
                        padding: "3px 10px", borderRadius: "var(--radius-full)", fontSize: 11, fontWeight: 700,
                        background: cat.bg, color: cat.color, fontFamily: "var(--font-accent)",
                      }}>
                        {categoryEmoji[goal.category]} {goal.category}
                      </span>
                      {goal.targetDate && (
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                          Due {new Date(goal.targetDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.4, fontFamily: "var(--font-accent)" }}>
                      {goal.title}
                    </p>
                  </div>
                  <button onClick={() => deleteGoal(goal.id)} className="btn btn-icon" style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0 }}>
                    <Trash2 size={13} />
                  </button>
                </div>

                {/* Progress bar */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>Progress</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: cat.color }}>{goal.progress}%</span>
                  </div>
                  <div style={{ height: 6, background: "var(--bg-soft)", borderRadius: 3, overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.progress}%` }}
                      style={{ height: "100%", background: cat.color, borderRadius: 3 }}
                    />
                  </div>
                  <input
                    type="range" min={0} max={100} value={goal.progress}
                    onChange={e => updateProgress(goal.id, Number(e.target.value))}
                    style={{ width: "100%", marginTop: 8, accentColor: cat.color, cursor: "pointer" }}
                  />
                </div>

                {/* Expand/collapse */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : goal.id)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                    padding: "8px 0", background: "none", border: "none", cursor: "pointer",
                    fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-body)",
                    borderTop: "1px solid var(--border-subtle)", marginBottom: isExpanded ? 12 : 0,
                  }}
                >
                  {isExpanded ? <><ChevronUp size={13} /> Less</> : <><ChevronDown size={13} /> Get AI Coaching</>}
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                      {goal.note && (
                        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 10, fontStyle: "italic" }}>
                          &ldquo;{goal.note}&rdquo;
                        </p>
                      )}
                      <button
                        onClick={() => getCoaching(goal)}
                        disabled={isLoadingThis}
                        className="btn btn-sm"
                        style={{
                          width: "100%", justifyContent: "center", gap: 6, marginBottom: 12,
                          background: cat.bg, color: cat.color, border: `1px solid ${cat.border}`,
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {isLoadingThis ? (
                          <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Sparkles size={14} /></motion.div> Thinking...</>
                        ) : (
                          <><Sparkles size={14} /> {coachingText ? "Get new coaching" : "Ask Coach for guidance"}</>
                        )}
                      </button>

                      {coachingText && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          style={{
                            padding: "14px 16px", borderRadius: "var(--radius-md)",
                            background: cat.bg, border: `1px solid ${cat.border}`,
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                            <Target size={13} color={cat.color} />
                            <span style={{ fontSize: 11, fontWeight: 700, color: cat.color, fontFamily: "var(--font-accent)" }}>
                              AI Coaching
                            </span>
                          </div>
                          <p style={{ fontSize: 13, color: "var(--text-primary)", lineHeight: 1.65 }}>{coachingText}</p>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
