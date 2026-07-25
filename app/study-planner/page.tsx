"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Trash2, Sparkles, BookOpen, Calendar } from "lucide-react";
import BottomNav from "../components/BottomNav";

interface Course {
  id: string;
  name: string;
  examDate: string;
}

interface Assignment {
  id: string;
  title: string;
  dueDate: string;
}

export default function StudyPlannerPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([
    { id: "1", name: "", examDate: "" }
  ]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function addCourse() {
    setCourses(prev => [...prev, { id: Date.now().toString(), name: "", examDate: "" }]);
  }

  function updateCourse(id: string, field: keyof Course, value: string) {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  }

  function removeCourse(id: string) {
    if (courses.length === 1) return;
    setCourses(prev => prev.filter(c => c.id !== id));
  }

  function addAssignment() {
    setAssignments(prev => [...prev, { id: Date.now().toString(), title: "", dueDate: "" }]);
  }

  function updateAssignment(id: string, field: keyof Assignment, value: string) {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, [field]: value } : a));
  }

  function removeAssignment(id: string) {
    setAssignments(prev => prev.filter(a => a.id !== id));
  }

  async function generatePlan() {
    const validCourses = courses.filter(c => c.name.trim() && c.examDate);
    if (validCourses.length === 0) {
      setError("Add at least one course with an exam date.");
      return;
    }
    setError("");
    setLoading(true);
    setPlan("");

    try {
      const res = await fetch("/api/study-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courses: validCourses,
          assignments: assignments.filter(a => a.title.trim() && a.dueDate),
          hoursPerDay,
        }),
      });
      const data = await res.json();
      if (data.plan) {
        setPlan(data.plan);
        // Save to localStorage for dashboard
        localStorage.setItem("mindease_study_plan", JSON.stringify({
          plan: data.plan,
          courses: validCourses,
          generatedAt: new Date().toISOString(),
        }));
      }
    } catch {
      setError("Could not generate plan. Make sure Ollama is running.");
    }
    setLoading(false);
  }

  // Format plan text with bold headings
  function renderPlan(text: string) {
    return text.split("\n").map((line, i) => {
      const boldLine = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      return (
        <p
          key={i}
          dangerouslySetInnerHTML={{ __html: boldLine }}
          style={{
            marginBottom: line.trim() === "" ? 8 : 6,
            color: line.startsWith("**") ? "var(--text-primary)" : "var(--text-secondary)",
            fontSize: 14,
            lineHeight: 1.7,
          }}
        />
      );
    });
  }

  return (
    <main style={{
      background: "var(--bg-main)", minHeight: "100vh",
      paddingBottom: 120, position: "relative", overflow: "hidden",
    }}>
      <div className="blob blob-blue" style={{ width: 300, height: 300, top: -80, right: -80 }} />
      <div className="blob blob-green" style={{ width: 250, height: 250, bottom: 200, left: -60 }} />

      {/* Header */}
      <div style={{
        padding: "14px 20px",
        display: "flex", alignItems: "center", gap: 12,
        borderBottom: "1px solid var(--border-subtle)",
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(245, 247, 245, 0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}>
        <button onClick={() => router.push("/dashboard")} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10 }}>
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 style={{ fontSize: 18, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)" }}>
            AI Study Planner
          </h1>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Powered by Gemma 4 — running on your device</p>
        </div>
      </div>

      <div className="container-narrow" style={{ paddingTop: 24, position: "relative", zIndex: 1 }}>

        {/* Courses */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 22, marginBottom: 16, borderRadius: "var(--radius-lg)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="icon-box icon-box-sm" style={{ background: "var(--accent-blue-subtle)", color: "var(--accent-blue)" }}>
                <BookOpen size={16} />
              </div>
              <span style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>
                My Courses & Exams
              </span>
            </div>
            <button onClick={addCourse} className="btn btn-sm btn-secondary" style={{ gap: 6 }}>
              <Plus size={13} /> Add Course
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {courses.map((course, i) => (
              <div key={course.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <input
                  value={course.name}
                  onChange={e => updateCourse(course.id, "name", e.target.value)}
                  placeholder={`Course ${i + 1} (e.g. MTH 201)`}
                  style={{ flex: 2, fontSize: 14, padding: "10px 14px", borderRadius: "var(--radius-md)" }}
                />
                <input
                  type="date"
                  value={course.examDate}
                  onChange={e => updateCourse(course.id, "examDate", e.target.value)}
                  style={{ flex: 1, fontSize: 14, padding: "10px 12px", borderRadius: "var(--radius-md)" }}
                />
                {courses.length > 1 && (
                  <button onClick={() => removeCourse(course.id)} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0 }}>
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Assignments */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card" style={{ padding: 22, marginBottom: 16, borderRadius: "var(--radius-lg)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="icon-box icon-box-sm" style={{ background: "var(--accent-coral-subtle)", color: "var(--accent-coral)" }}>
                <Calendar size={16} />
              </div>
              <span style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>
                Assignments <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: 13 }}>(optional)</span>
              </span>
            </div>
            <button onClick={addAssignment} className="btn btn-sm btn-secondary" style={{ gap: 6 }}>
              <Plus size={13} /> Add
            </button>
          </div>

          {assignments.length === 0 ? (
            <p style={{ color: "var(--text-muted)", fontSize: 13, textAlign: "center", padding: "8px 0" }}>
              No assignments added — Gemma will focus on exam prep
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {assignments.map(a => (
                <div key={a.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <input
                    value={a.title}
                    onChange={e => updateAssignment(a.id, "title", e.target.value)}
                    placeholder="Assignment title"
                    style={{ flex: 2, fontSize: 14, padding: "10px 14px", borderRadius: "var(--radius-md)" }}
                  />
                  <input
                    type="date"
                    value={a.dueDate}
                    onChange={e => updateAssignment(a.id, "dueDate", e.target.value)}
                    style={{ flex: 1, fontSize: 14, padding: "10px 12px", borderRadius: "var(--radius-md)" }}
                  />
                  <button onClick={() => removeAssignment(a.id)} className="btn btn-icon" style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0 }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Hours per day */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card" style={{ padding: 22, marginBottom: 20, borderRadius: "var(--radius-lg)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>
              Available study time
            </span>
            <span style={{ fontSize: 22, fontWeight: 700, color: "var(--primary)", fontFamily: "var(--font-accent)" }}>
              {hoursPerDay}h/day
            </span>
          </div>
          <input
            type="range"
            min={1} max={10} value={hoursPerDay}
            onChange={e => setHoursPerDay(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--primary)", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
            <span>1h (light)</span>
            <span>5h (moderate)</span>
            <span>10h (intensive)</span>
          </div>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{
            padding: "12px 16px", borderRadius: "var(--radius-md)", marginBottom: 16,
            background: "rgba(232, 115, 74, 0.08)", border: "1px solid rgba(232, 115, 74, 0.2)",
            color: "var(--accent-coral)", fontSize: 13,
          }}>
            {error}
          </motion.div>
        )}

        {/* Generate button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          onClick={generatePlan}
          disabled={loading}
          className="btn btn-primary"
          style={{ width: "100%", marginBottom: 24, gap: 10, justifyContent: "center" }}
        >
          {loading ? (
            <>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <Sparkles size={18} />
              </motion.div>
              Gemma is planning your schedule...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate My Study Plan
            </>
          )}
        </motion.button>

        {/* Plan output */}
        <AnimatePresence>
          {plan && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="card"
              style={{ padding: 24, borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-lg)" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: 18 }}>📅</span>
                <span style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)", fontFamily: "var(--font-accent)" }}>
                  Your Personalized Study Plan
                </span>
                <div className="badge badge-green" style={{ marginLeft: "auto", fontSize: 11 }}>
                  🌿 Gemma 4
                </div>
              </div>
              <div>{renderPlan(plan)}</div>
              <button
                onClick={generatePlan}
                className="btn btn-secondary btn-sm"
                style={{ marginTop: 16, gap: 6 }}
              >
                <Sparkles size={13} /> Regenerate Plan
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </main>
  );
}
