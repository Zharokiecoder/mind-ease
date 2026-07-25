"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MessageCircle, BarChart2, BookOpen, Moon, Sparkles,
  BookMarked, Target, GraduationCap, Lightbulb, Calendar
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";

interface Deadline { name: string; examDate: string; }

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [greeting, setGreeting] = useState("");
  const [greetingEmoji, setGreetingEmoji] = useState("☀️");
  const [loading, setLoading] = useState(true);
  const [aiTip, setAiTip] = useState("");
  const [tipLoading, setTipLoading] = useState(false);
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [moodScore, setMoodScore] = useState<number | null>(null);

  const fetchDailyTip = useCallback(async (hour: number, mood?: number) => {
    // Cache tip per session
    const cached = sessionStorage.getItem("mindease_daily_tip");
    if (cached) { setAiTip(cached); return; }

    setTipLoading(true);
    try {
      const timeOfDay = hour < 12 ? "morning" : hour < 17 ? "afternoon" : hour < 21 ? "evening" : "night";
      const moodLabels = ["", "awful", "low", "okay", "good", "amazing"];
      const res = await fetch("/api/daily-tip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timeOfDay, mood: mood ? moodLabels[mood] : undefined }),
      });
      const data = await res.json();
      if (data.tip) {
        setAiTip(data.tip);
        sessionStorage.setItem("mindease_daily_tip", data.tip);
      }
    } catch { setAiTip("Take a deep breath, drink some water, and remember — one step at a time. 🌿"); }
    setTipLoading(false);
  }, []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push("/login"); return; }
      setUser(data.user);
      setLoading(false);
    });

    const hour = new Date().getHours();
    if (hour < 12) { setGreeting("Good morning"); setGreetingEmoji("☀️"); }
    else if (hour < 17) { setGreeting("Good afternoon"); setGreetingEmoji("🌤️"); }
    else if (hour < 21) { setGreeting("Good evening"); setGreetingEmoji("🌅"); }
    else { setGreeting("Hey, night owl"); setGreetingEmoji("🌙"); }

    // Read localStorage data
    try {
      // Mood score from recent entries
      const savedMoods = localStorage.getItem("mindease_moods");
      if (savedMoods) {
        const moods = JSON.parse(savedMoods);
        if (moods.length > 0) setMoodScore(moods[moods.length - 1].value);
      }
      // Upcoming deadlines from study planner
      const savedPlan = localStorage.getItem("mindease_study_plan");
      if (savedPlan) {
        const planData = JSON.parse(savedPlan);
        if (planData.courses) {
          const upcoming = planData.courses
            .filter((c: Deadline) => c.examDate && new Date(c.examDate) >= new Date())
            .sort((a: Deadline, b: Deadline) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime())
            .slice(0, 3);
          setDeadlines(upcoming);
        }
      }
    } catch { /* ignore */ }

    fetchDailyTip(hour);
  }, [router, fetchDailyTip]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  if (loading) {
    return (
      <main style={{ background: "var(--bg-main)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} style={{ fontSize: 48 }}>🌿</motion.div>
      </main>
    );
  }

  const username = user?.email?.split("@")[0] || "Friend";
  const moodEmojis = ["", "😢", "😔", "😐", "🙂", "😄"];
  const wellbeingScore = moodScore ? Math.round((moodScore / 5) * 100) : null;

  const features = [
    { icon: <MessageCircle size={20} />, label: "AI Chat", sub: "Talk to MindEase", path: "/chat", color: "var(--primary)", bg: "var(--primary-subtle)", border: "rgba(45,139,95,0.15)", wide: true },
    { icon: <BarChart2 size={20} />, label: "Mood Tracker", sub: "Log how you feel", path: "/mood", color: "var(--accent-coral)", bg: "var(--accent-coral-subtle)", border: "rgba(232,115,74,0.15)", wide: false },
    { icon: <BookOpen size={20} />, label: "Journal", sub: "Write privately", path: "/journal", color: "var(--accent-blue)", bg: "var(--accent-blue-subtle)", border: "rgba(74,144,217,0.15)", wide: false },
    { icon: <BookMarked size={20} />, label: "Study Planner", sub: "AI schedule", path: "/study-planner", color: "var(--accent-teal)", bg: "var(--accent-teal-subtle)", border: "rgba(58,186,180,0.15)", wide: false },
    { icon: <Lightbulb size={20} />, label: "Note Summarizer", sub: "Flash cards & quiz", path: "/notes", color: "var(--accent-pink)", bg: "var(--accent-pink-subtle)", border: "rgba(212,104,140,0.15)", wide: false },
    { icon: <Target size={20} />, label: "Goal Coach", sub: "Track & be coached", path: "/goals", color: "var(--accent-coral)", bg: "var(--accent-coral-subtle)", border: "rgba(232,115,74,0.15)", wide: false },
    { icon: <GraduationCap size={20} />, label: "Campus Guide", sub: "Find resources", path: "/campus", color: "var(--accent-blue)", bg: "var(--accent-blue-subtle)", border: "rgba(74,144,217,0.15)", wide: false },
    { icon: <Moon size={20} />, label: "Late Night Mode", sub: "Can't sleep?", path: "/latenight", color: "var(--accent-teal)", bg: "var(--accent-teal-subtle)", border: "rgba(58,186,180,0.15)", wide: true },
  ];

  return (
    <main style={{ background: "var(--bg-main)", minHeight: "100vh", paddingBottom: 100, position: "relative", overflow: "hidden" }}>
      <div className="blob blob-green" style={{ width: 400, height: 400, top: -120, right: -120 }} />
      <div className="blob blob-sage" style={{ width: 300, height: 300, bottom: 200, left: -100 }} />

      <Navbar showLogout onLogout={handleLogout} />

      <div className="container-narrow" style={{ paddingTop: 28, paddingBottom: 20, position: "relative", zIndex: 1 }}>

        {/* Greeting */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ marginBottom: 24 }}>
          <div className="badge badge-green" style={{ marginBottom: 12 }}>
            <Sparkles size={12} /> Your safe space
          </div>
          <h1 style={{ fontSize: 30, fontFamily: "var(--font-heading)", fontWeight: 400, color: "var(--text-primary)", marginBottom: 6, lineHeight: 1.2 }}>
            {greeting}, <span className="gradient-text">{username}</span> {greetingEmoji}
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>
            Whatever you&apos;re carrying today — you don&apos;t have to carry it alone.
          </p>
        </motion.div>

        {/* Stats row */}
        {(wellbeingScore !== null || deadlines.length > 0) && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            style={{ display: "grid", gridTemplateColumns: wellbeingScore !== null ? "1fr 1fr" : "1fr", gap: 12, marginBottom: 16 }}>
            {wellbeingScore !== null && (
              <div className="card" style={{ padding: "16px 18px", borderRadius: "var(--radius-lg)", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 28 }}>{moodEmojis[moodScore || 3]}</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", fontFamily: "var(--font-accent)", marginBottom: 2 }}>WELLBEING</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "var(--primary)", fontFamily: "var(--font-accent)" }}>{wellbeingScore}%</div>
                </div>
              </div>
            )}
            {deadlines.length > 0 && (
              <div className="card" style={{ padding: "16px 18px", borderRadius: "var(--radius-lg)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <Calendar size={12} color="var(--accent-coral)" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", fontFamily: "var(--font-accent)" }}>UPCOMING EXAMS</span>
                </div>
                {deadlines.map((d, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                    <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{d.name}</span>
                    <span style={{ color: "var(--accent-coral)", fontWeight: 600 }}>
                      {new Date(d.examDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Mood check-in strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card card-hover card-interactive mood-checkin-strip"
          style={{ padding: "16px 20px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "var(--radius-lg)", flexWrap: "wrap", gap: 10 }}
          onClick={() => router.push("/mood")}
        >
          <div>
            <div style={{ color: "var(--text-primary)", fontWeight: 600, fontSize: 14, marginBottom: 2, fontFamily: "var(--font-accent)" }}>How are you feeling today?</div>
            <div style={{ color: "var(--text-muted)", fontSize: 12 }}>Tap to log your mood check-in</div>
          </div>
          <div style={{ display: "flex", gap: 7 }}>
            {["😄", "🙂", "😐", "😔", "😢"].map((e, i) => (
              <motion.span key={i} whileHover={{ scale: 1.3 }} style={{ fontSize: 22, cursor: "pointer" }}
                onClick={ev => { ev.stopPropagation(); router.push("/mood"); }}>
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* AI Daily Tip */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="card card-green"
          style={{ padding: "16px 20px", marginBottom: 16, borderRadius: "var(--radius-lg)", display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--primary-subtle)", border: "1px solid rgba(45,139,95,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Sparkles size={16} color="var(--primary)" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--primary)", fontFamily: "var(--font-accent)", marginBottom: 4, letterSpacing: "0.5px" }}>GEMMA 4 TIP FOR TODAY</div>
            {tipLoading ? (
              <div style={{ display: "flex", gap: 5, alignItems: "center", height: 20 }}>
                {[0, 1, 2].map(i => (
                  <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--primary)" }} />
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>{aiTip || "Loading your tip..."}</p>
            )}
          </div>
        </motion.div>

        {/* Feature grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {features.map((f, i) => (
            <motion.div
              key={f.path}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.04 }}
              onClick={() => router.push(f.path)}
              className="card card-interactive"
              style={{
                gridColumn: f.wide ? "1 / -1" : "span 1",
                padding: f.wide ? "18px 22px" : 18,
                borderRadius: "var(--radius-lg)", borderColor: f.border,
                background: `linear-gradient(135deg, #FFFFFF, ${f.bg})`,
                display: "flex", flexDirection: f.wide ? "row" : "column",
                alignItems: f.wide ? "center" : "flex-start",
                gap: f.wide ? 14 : 10,
              }}
            >
              <div style={{
                width: f.wide ? 44 : 40, height: f.wide ? 44 : 40,
                borderRadius: f.wide ? 12 : 10, flexShrink: 0,
                background: f.bg, color: f.color,
                border: `1px solid ${f.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {f.icon}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: f.wide ? 15 : 13, color: "var(--text-primary)", fontFamily: "var(--font-accent)", marginBottom: 2 }}>{f.label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: 12, lineHeight: 1.4 }}>{f.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ textAlign: "center", marginTop: 36, color: "var(--text-muted)", fontSize: 13, fontStyle: "italic", lineHeight: 1.7, fontFamily: "var(--font-heading)" }}>
          &quot;You don&apos;t have to be okay all the time. You just have to keep going.&quot;
        </motion.div>
      </div>

      <BottomNav />
    </main>
  );
}