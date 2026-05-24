"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";

const moods = [
  { emoji: "😄", label: "Amazing", value: 5, color: "#e9c46a" },
  { emoji: "🙂", label: "Good", value: 4, color: "#52d88a" },
  { emoji: "😐", label: "Okay", value: 3, color: "#4f9cf9" },
  { emoji: "😔", label: "Low", value: 2, color: "#c9184a" },
  { emoji: "😢", label: "Awful", value: 1, color: "#9b2335" },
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

  return (
    <main style={{
      background: "#12090f", minHeight: "100vh",
      padding: "24px 16px"
    }}>
      <div style={{ maxWidth: 520, margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center",
          gap: 12, marginBottom: 40
        }}>
          <button
            onClick={() => router.back()}
            style={{
              background: "none", border: "none",
              cursor: "pointer", color: "#9d8a96",
              display: "flex", alignItems: "center", padding: 4
            }}>
            <ArrowLeft size={20} />
          </button>
          <h1 style={{
            fontSize: 20, fontWeight: 700, color: "#fce4ec"
          }}>
            How are you feeling?
          </h1>
        </div>

        <AnimatePresence mode="wait">

          {/* Step 1 — Pick mood */}
          {step === "mood" && (
            <motion.div
              key="mood"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}>

              <p style={{
                color: "#9d8a96", fontSize: 15,
                marginBottom: 32, lineHeight: 1.6
              }}>
                Take a second to check in with yourself.
                How would you describe today?
              </p>

              <div style={{
                display: "flex", flexDirection: "column", gap: 12
              }}>
                {moods.map((mood) => (
                  <motion.button
                    key={mood.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedMood(mood);
                      setStep("feelings");
                    }}
                    style={{
                      display: "flex", alignItems: "center", gap: 16,
                      padding: "18px 20px", borderRadius: 16,
                      background: "#1c1018",
                      border: `1px solid rgba(${mood.value === 5 ? "233,196,106" : "255,255,255"},0.08)`,
                      cursor: "pointer", textAlign: "left",
                      transition: "all 0.2s ease"
                    }}>
                    <span style={{ fontSize: 32 }}>{mood.emoji}</span>
                    <div>
                      <div style={{
                        fontWeight: 600, fontSize: 16,
                        color: "#fce4ec", marginBottom: 2
                      }}>
                        {mood.label}
                      </div>
                      <div style={{ fontSize: 13, color: "#6b5a63" }}>
                        {mood.value === 5 && "Everything feels great today"}
                        {mood.value === 4 && "Doing pretty well overall"}
                        {mood.value === 3 && "Getting through the day"}
                        {mood.value === 2 && "Struggling a bit today"}
                        {mood.value === 1 && "Really hard day"}
                      </div>
                    </div>
                    <div style={{
                      marginLeft: "auto", width: 10, height: 10,
                      borderRadius: "50%", background: mood.color,
                      flexShrink: 0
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
              exit={{ opacity: 0, y: -20 }}>

              {/* Selected mood recap */}
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "14px 18px", borderRadius: 14,
                background: "#1c1018",
                border: "1px solid rgba(233,196,106,0.1)",
                marginBottom: 28
              }}>
                <span style={{ fontSize: 28 }}>{selectedMood?.emoji}</span>
                <div>
                  <div style={{ color: "#fce4ec", fontWeight: 600, fontSize: 15 }}>
                    Feeling {selectedMood?.label}
                  </div>
                  <button
                    onClick={() => setStep("mood")}
                    style={{
                      background: "none", border: "none",
                      color: "#ff8fa3", fontSize: 12,
                      cursor: "pointer", padding: 0
                    }}>
                    Change
                  </button>
                </div>
              </div>

              <p style={{
                color: "#9d8a96", fontSize: 15,
                marginBottom: 20, lineHeight: 1.6
              }}>
                What's contributing to this feeling?
                Pick all that apply.
              </p>

              <div style={{
                display: "flex", flexWrap: "wrap", gap: 10,
                marginBottom: 32
              }}>
                {feelings.map(f => (
                  <motion.button
                    key={f}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleFeeling(f)}
                    style={{
                      padding: "9px 18px", borderRadius: 20,
                      fontSize: 14, cursor: "pointer",
                      border: selectedFeelings.includes(f)
                        ? "1px solid rgba(201,24,74,0.5)"
                        : "1px solid rgba(255,255,255,0.08)",
                      background: selectedFeelings.includes(f)
                        ? "rgba(201,24,74,0.15)"
                        : "#1c1018",
                      color: selectedFeelings.includes(f)
                        ? "#ff8fa3" : "#9d8a96",
                      transition: "all 0.2s ease"
                    }}>
                    {f}
                  </motion.button>
                ))}
              </div>

              <button
                onClick={() => setStep("note")}
                style={{
                  width: "100%", padding: "14px",
                  borderRadius: 14,
                  background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                  color: "white", border: "none",
                  cursor: "pointer", fontSize: 15, fontWeight: 600,
                  boxShadow: "0 8px 24px rgba(201,24,74,0.3)"
                }}>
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
              exit={{ opacity: 0, y: -20 }}>

              <p style={{
                color: "#9d8a96", fontSize: 15,
                marginBottom: 20, lineHeight: 1.6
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
                  width: "100%", borderRadius: 14,
                  padding: "14px 16px", resize: "none",
                  background: "#1c1018",
                  border: "1px solid rgba(233,196,106,0.1)",
                  color: "#fce4ec", fontSize: 14,
                  lineHeight: 1.6, outline: "none",
                  fontFamily: "inherit", marginBottom: 20
                }}
              />

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => setStep("feelings")}
                  style={{
                    flex: 1, padding: "14px",
                    borderRadius: 14,
                    background: "#1c1018",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#9d8a96", cursor: "pointer",
                    fontSize: 15
                  }}>
                  Back
                </button>
                <button
                  onClick={saveMood}
                  disabled={saving}
                  style={{
                    flex: 2, padding: "14px",
                    borderRadius: 14,
                    background: saving
                      ? "#2d1520"
                      : "linear-gradient(135deg,#c9184a,#e9c46a)",
                    color: saving ? "#6b5a63" : "white",
                    border: "none", cursor: saving ? "not-allowed" : "pointer",
                    fontSize: 15, fontWeight: 600,
                    boxShadow: saving ? "none" : "0 8px 24px rgba(201,24,74,0.3)"
                  }}>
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
              style={{ textAlign: "center", paddingTop: 40 }}>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", margin: "0 auto 24px"
                }}>
                <Check size={36} color="white" strokeWidth={3} />
              </motion.div>

              <h2 style={{
                fontSize: 24, fontWeight: 700,
                color: "#fce4ec", marginBottom: 10
              }}>
                Check-in saved 💛
              </h2>
              <p style={{
                color: "#9d8a96", fontSize: 15,
                lineHeight: 1.7, marginBottom: 36,
                maxWidth: 320, margin: "0 auto 36px"
              }}>
                You showed up for yourself today.
                That matters more than you know.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <button
                  onClick={() => router.push("/chat")}
                  style={{
                    width: "100%", padding: "14px",
                    borderRadius: 14,
                    background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                    color: "white", border: "none",
                    cursor: "pointer", fontSize: 15, fontWeight: 600,
                    boxShadow: "0 8px 24px rgba(201,24,74,0.3)"
                  }}>
                  Talk to MindEase about it
                </button>
                <button
                  onClick={() => {
                    setStep("mood");
                    setSelectedMood(null);
                    setSelectedFeelings([]);
                    setNote("");
                  }}
                  style={{
                    width: "100%", padding: "14px",
                    borderRadius: 14,
                    background: "#1c1018",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#9d8a96", cursor: "pointer", fontSize: 15
                  }}>
                  Log another check-in
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}