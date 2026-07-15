"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import BottomNav from "../components/BottomNav";

const moods = [
  { emoji: "😄", label: "Amazing", value: 5, color: "var(--primary)", bg: "var(--primary-subtle)" },
  { emoji: "🙂", label: "Good", value: 4, color: "var(--accent-teal)", bg: "var(--accent-teal-subtle)" },
  { emoji: "😐", label: "Okay", value: 3, color: "var(--accent-blue)", bg: "var(--accent-blue-subtle)" },
  { emoji: "😔", label: "Low", value: 2, color: "var(--accent-coral)", bg: "var(--accent-coral-subtle)" },
  { emoji: "😢", label: "Awful", value: 1, color: "#D45555", bg: "rgba(212, 85, 85, 0.08)" },
];

const feelings = [
  "Anxious", "Lonely", "Hopeful", "Tired", "Grateful",
  "Overwhelmed", "Calm", "Excited", "Sad", "Motivated",
  "Stressed", "Content", "Angry", "Confused", "Peaceful"
];

export default function MoodPage() {
  const router = useRouter();
  const [step, setStep] = useState<"mood" | "feelings" | "note" | "done">("mood");
  const [selectedMood, setSelectedMood] = useState<typeof moods[0] | null>(null);
  const [selectedFeelings, setSelectedFeelings] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  function toggleFeeling(f: string) {
    setSelectedFeelings(prev =>
      prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
    );
  }

  async function saveMood() {
    setSaving(true);
    // Save to Supabase later — for now just show done
    await new Promise(r => setTimeout(r, 800));
    setStep("done");
    setSaving(false);
  }

  // Step indicator
  const steps = ["mood", "feelings", "note"];
  const currentStepIndex = steps.indexOf(step);

  return (
    <main style={{
      background: "var(--bg-main)", minHeight: "100vh",
      padding: "0 0 120px",
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative blobs */}
      <div className="blob blob-sage" style={{ width: 300, height: 300, top: -80, right: -80 }} />
      <div className="blob blob-green" style={{ width: 250, height: 250, bottom: 100, left: -60 }} />

      {/* Header */}
      <div style={{
        padding: "16px 20px",
        display: "flex", alignItems: "center",
        gap: 12, borderBottom: "1px solid var(--border-subtle)",
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(245, 247, 245, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}>
        <button
          onClick={() => router.back()}
          className="btn btn-icon"
          style={{ width: 36, height: 36, borderRadius: 10 }}
        >
          <ArrowLeft size={18} />
        </button>
        <h1 style={{
          fontSize: 20,
          fontFamily: "var(--font-heading)",
          fontWeight: 400,
          color: "var(--text-primary)",
        }}>
          How are you feeling?
        </h1>
      </div>

      <div className="container-narrow" style={{ paddingTop: 24, position: "relative", zIndex: 1 }}>

        {/* Step progress — only show during active steps */}
        {step !== "done" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: "flex", gap: 8, marginBottom: 32,
              justifyContent: "center",
            }}
          >
            {steps.map((s, i) => (
              <div
                key={s}
                style={{
                  height: 4,
                  flex: 1,
                  maxWidth: 80,
                  borderRadius: 2,
                  background: i <= currentStepIndex
                    ? "var(--primary)"
                    : "var(--border-light)",
                  transition: "background 0.3s ease",
                }}
              />
            ))}
          </motion.div>
        )}

        <AnimatePresence mode="wait">

          {/* Step 1 — Pick mood */}
          {step === "mood" && (
            <motion.div
              key="mood"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <p style={{
                color: "var(--text-secondary)", fontSize: 16,
                marginBottom: 28, lineHeight: 1.65,
              }}>
                Take a second to check in with yourself.
                How would you describe today?
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {moods.map((mood) => (
                  <motion.button
                    key={mood.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedMood(mood);
                      setStep("feelings");
                    }}
                    className="card card-interactive"
                    style={{
                      display: "flex", alignItems: "center", gap: 16,
                      padding: "18px 22px", borderRadius: "var(--radius-lg)",
                      textAlign: "left",
                      width: "100%",
                    }}
                  >
                    <span style={{ fontSize: 36 }}>{mood.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontWeight: 600, fontSize: 16,
                        color: "var(--text-primary)",
                        fontFamily: "var(--font-accent)",
                        marginBottom: 2,
                      }}>
                        {mood.label}
                      </div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                        {mood.value === 5 && "Everything feels great today"}
                        {mood.value === 4 && "Doing pretty well overall"}
                        {mood.value === 3 && "Getting through the day"}
                        {mood.value === 2 && "Struggling a bit today"}
                        {mood.value === 1 && "Really hard day"}
                      </div>
                    </div>
                    <div style={{
                      width: 12, height: 12, borderRadius: "50%",
                      background: mood.color, flexShrink: 0,
                      boxShadow: `0 0 10px ${mood.bg}`,
                    }} />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2 — Pick feelings */}
          {step === "feelings" && (
            <motion.div
              key="feelings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Selected mood recap */}
              <div className="card" style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "14px 18px", borderRadius: "var(--radius-md)",
                marginBottom: 28,
              }}>
                <span style={{ fontSize: 28 }}>{selectedMood?.emoji}</span>
                <div>
                  <div style={{
                    color: "var(--text-primary)",
                    fontWeight: 600, fontSize: 15,
                    fontFamily: "var(--font-accent)",
                  }}>
                    Feeling {selectedMood?.label}
                  </div>
                  <button
                    onClick={() => setStep("mood")}
                    style={{
                      background: "none", border: "none",
                      color: "var(--primary)", fontSize: 12,
                      cursor: "pointer", padding: 0, fontWeight: 500,
                    }}
                  >
                    Change
                  </button>
                </div>
              </div>

              <p style={{
                color: "var(--text-secondary)", fontSize: 16,
                marginBottom: 20, lineHeight: 1.65,
              }}>
                What&apos;s contributing to this feeling?
                Pick all that apply.
              </p>

              <div style={{
                display: "flex", flexWrap: "wrap", gap: 10,
                marginBottom: 32,
              }}>
                {feelings.map(f => (
                  <motion.button
                    key={f}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleFeeling(f)}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "var(--radius-full)",
                      fontSize: 14,
                      cursor: "pointer",
                      fontFamily: "var(--font-body)",
                      border: selectedFeelings.includes(f)
                        ? "1.5px solid var(--primary)"
                        : "1.5px solid var(--border-light)",
                      background: selectedFeelings.includes(f)
                        ? "var(--primary-subtle)"
                        : "var(--bg-card)",
                      color: selectedFeelings.includes(f)
                        ? "var(--primary)" : "var(--text-secondary)",
                      fontWeight: selectedFeelings.includes(f) ? 600 : 400,
                      transition: "all 0.2s ease",
                      boxShadow: selectedFeelings.includes(f) ? "var(--shadow-xs)" : "none",
                    }}
                  >
                    {f}
                  </motion.button>
                ))}
              </div>

              <button
                onClick={() => setStep("note")}
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                Continue →
              </button>
            </motion.div>
          )}

          {/* Step 3 — Add note */}
          {step === "note" && (
            <motion.div
              key="note"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <p style={{
                color: "var(--text-secondary)", fontSize: 16,
                marginBottom: 20, lineHeight: 1.65,
              }}>
                Anything you want to add? Even a few words help
                you understand your patterns over time.
              </p>

              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="What's on your mind today... (optional)"
                rows={5}
                style={{
                  width: "100%",
                  borderRadius: "var(--radius-lg)",
                  padding: "16px 18px",
                  resize: "none",
                  marginBottom: 20,
                  fontSize: 15,
                  lineHeight: 1.65,
                }}
              />

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => setStep("feelings")}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Back
                </button>
                <button
                  onClick={saveMood}
                  disabled={saving}
                  className="btn btn-primary"
                  style={{ flex: 2 }}
                >
                  {saving ? "Saving..." : "Save check-in ✓"}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4 — Done */}
          {step === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: "center", paddingTop: 40 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--primary), var(--accent-teal))",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", margin: "0 auto 24px",
                  boxShadow: "0 8px 28px rgba(45, 139, 95, 0.25)",
                }}
              >
                <Check size={36} color="white" strokeWidth={3} />
              </motion.div>

              <h2 style={{
                fontSize: 26,
                fontFamily: "var(--font-heading)",
                fontWeight: 400,
                color: "var(--text-primary)",
                marginBottom: 10,
              }}>
                Check-in saved 🌿
              </h2>
              <p style={{
                color: "var(--text-secondary)", fontSize: 16,
                lineHeight: 1.7, marginBottom: 36,
                maxWidth: 320, margin: "0 auto 36px",
              }}>
                You showed up for yourself today.
                That matters more than you know.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <button
                  onClick={() => router.push("/chat")}
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                >
                  Talk to MindEase about it
                </button>
                <button
                  onClick={() => {
                    setStep("mood");
                    setSelectedMood(null);
                    setSelectedFeelings([]);
                    setNote("");
                  }}
                  className="btn btn-secondary"
                  style={{ width: "100%" }}
                >
                  Log another check-in
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </main>
  );
}