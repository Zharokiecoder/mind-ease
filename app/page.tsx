"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  MessageCircle, BarChart2, BookOpen,
  Moon, Shield, ArrowRight, Heart,
  BookMarked, Target, GraduationCap, Lightbulb
} from "lucide-react";
import Navbar from "./components/Navbar";

export default function LandingPage() {
  const router = useRouter();

  const features = [
    {
      icon: <MessageCircle size={22} />,
      title: "AI Chat Support",
      desc: "Talk to Gemma 4 anytime — a caring companion for your mental wellbeing.",
      color: "var(--primary)",
      bg: "var(--primary-subtle)",
    },
    {
      icon: <BarChart2 size={22} />,
      title: "Mood Tracking",
      desc: "Log daily moods and let AI surface patterns and wellbeing insights.",
      color: "var(--accent-coral)",
      bg: "var(--accent-coral-subtle)",
    },
    {
      icon: <BookOpen size={22} />,
      title: "AI Journal",
      desc: "Write privately. Gemma analyzes trends, triggers, and positive habits.",
      color: "var(--accent-blue)",
      bg: "var(--accent-blue-subtle)",
    },
    {
      icon: <BookMarked size={22} />,
      title: "Study Planner",
      desc: "Input exams and deadlines — Gemma builds your personalized study schedule.",
      color: "var(--accent-teal)",
      bg: "var(--accent-teal-subtle)",
    },
    {
      icon: <Lightbulb size={22} />,
      title: "Note Summarizer",
      desc: "Paste lecture notes and get summaries, flashcards, and a quiz in seconds.",
      color: "var(--accent-pink)",
      bg: "var(--accent-pink-subtle)",
    },
    {
      icon: <Target size={22} />,
      title: "Goal Coach",
      desc: "Set academic and wellbeing goals. Gemma tracks progress and coaches you.",
      color: "var(--accent-coral)",
      bg: "var(--accent-coral-subtle)",
    },
    {
      icon: <GraduationCap size={22} />,
      title: "Campus Guide",
      desc: "Find counseling, libraries, scholarships, and emergency contacts on campus.",
      color: "var(--accent-blue)",
      bg: "var(--accent-blue-subtle)",
    },
    {
      icon: <Shield size={22} />,
      title: "100% Offline AI",
      desc: "Powered by Gemma 4 running locally on your device. Zero data leaves your machine.",
      color: "var(--accent-teal)",
      bg: "var(--accent-teal-subtle)",
    },
  ];

  return (
    <main style={{ background: "var(--bg-main)", minHeight: "100vh", position: "relative", overflow: "hidden" }}>

      {/* Decorative blobs */}
      <div className="blob blob-green" style={{ width: 500, height: 500, top: -150, right: -150 }} />
      <div className="blob blob-sage" style={{ width: 400, height: 400, bottom: 100, left: -120 }} />
      <div className="blob blob-teal" style={{ width: 350, height: 350, top: "60%", left: "50%" }} />

      <Navbar showAuth />

      {/* ─── Hero Section (Split Layout) ─── */}
      <section style={{ paddingTop: 80, position: "relative", zIndex: 1 }}>
        <div className="hero-split">

          {/* LEFT — Text content */}
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Badge */}
            <div className="badge badge-green" style={{ marginBottom: 28 }}>
              <Heart size={13} />
              <span>Your mental wellness matters</span>
            </div>

            {/* Headline */}
            <h1
              className="hero-title"
              style={{
                fontSize: 52,
                fontFamily: "var(--font-heading)",
                fontWeight: 400,
                lineHeight: 1.15,
                marginBottom: 20,
                letterSpacing: "-1px",
                color: "var(--text-primary)",
              }}
            >
              Your safe space<br />
              to pause, reflect,<br />
              <span className="gradient-text" style={{ fontSize: 52, fontFamily: "var(--font-heading)", fontStyle: "italic" }}>
                and grow.
              </span>
            </h1>

            {/* Description */}
            <p style={{
              color: "var(--text-secondary)",
              fontSize: 17,
              lineHeight: 1.75,
              marginBottom: 36,
              maxWidth: 440,
            }}>
              MindEase is your AI-powered student wellbeing & academic success companion.
              Powered by Google Gemma 4 — running fully offline on your device.
              Chat, journal, plan your studies, and grow — anytime, anywhere.
            </p>

            {/* CTAs */}
            <div className="hero-buttons" style={{
              display: "flex", gap: 14,
              flexWrap: "wrap", marginBottom: 48,
            }}>
              <button
                onClick={() => router.push("/signup")}
                className="btn btn-primary btn-lg"
              >
                Start Your Journey
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => router.push("/chat")}
                className="btn btn-secondary btn-lg"
                style={{ gap: 10 }}
              >
                Try Anonymously
              </button>
            </div>

            {/* Social proof */}
            <div style={{ display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {/* Avatar stack */}
                <div style={{ display: "flex" }}>
                  {["😊", "🙂", "😄"].map((emoji, i) => (
                    <div
                      key={i}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background: i === 0 ? "var(--primary-subtle)" : i === 1 ? "var(--accent-coral-subtle)" : "var(--accent-blue-subtle)",
                        border: "2px solid var(--bg-main)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 16,
                        marginLeft: i > 0 ? -10 : 0,
                        position: "relative",
                        zIndex: 3 - i,
                      }}
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>
                    Built for Africa
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    Nigeria & beyond
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "var(--primary-subtle)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Shield size={16} color="var(--primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>
                    Private & Secure
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    Your data is always protected
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Illustration + Phone mockup */}
          <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{ position: "relative" }}
          >
            {/* Hero illustration */}
            <div style={{ position: "relative", width: "100%", maxWidth: 460 }}>
              <Image
                src="/hero-illustration.png"
                alt="Person relaxing with MindEase"
                width={460}
                height={460}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
                priority
              />

              {/* Floating phone mockup */}
              <motion.div
                className="phone-mockup"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
              >
                {/* Phone header */}
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  marginBottom: 12,
                }}>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Good morning,</div>
                    <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--font-accent)", color: "var(--text-primary)" }}>
                      Muhammad 👋
                    </div>
                  </div>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--primary), var(--accent-teal))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14,
                  }}>😊</div>
                </div>

                {/* Mood question */}
                <div style={{
                  fontSize: 12, fontWeight: 600, color: "var(--text-secondary)",
                  marginBottom: 8,
                }}>How are you feeling today?</div>

                {/* Mood emojis */}
                <div style={{
                  display: "flex", gap: 8, marginBottom: 14,
                  justifyContent: "space-between",
                }}>
                  {["😄", "🙂", "😐", "😔", "😢"].map((e, i) => (
                    <div key={i} style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: i === 0 ? "var(--primary-subtle)" : "var(--bg-soft)",
                      border: i === 0 ? "1.5px solid var(--primary)" : "1px solid var(--border-light)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18,
                    }}>{e}</div>
                  ))}
                </div>

                {/* Quick actions */}
                <div style={{
                  fontSize: 12, fontWeight: 600, color: "var(--text-secondary)",
                  marginBottom: 8,
                }}>Quick Actions</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
                  {[
                    { icon: "💬", label: "Chat", bg: "var(--primary-subtle)" },
                    { icon: "📖", label: "Journal", bg: "var(--accent-blue-subtle)" },
                    { icon: "📊", label: "Mood", bg: "var(--accent-coral-subtle)" },
                    { icon: "🌙", label: "Relax", bg: "var(--accent-teal-subtle)" },
                  ].map((item) => (
                    <div key={item.label} style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                      padding: "8px 4px", borderRadius: 10,
                      background: item.bg,
                    }}>
                      <span style={{ fontSize: 18 }}>{item.icon}</span>
                      <span style={{ fontSize: 9, fontWeight: 600, color: "var(--text-secondary)" }}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Features Section ─── */}
      <section id="features" style={{ padding: "80px 24px 80px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Decorative leaf */}
            <div style={{ fontSize: 24, marginBottom: 8 }}>🌿</div>
            <h2 style={{
              fontSize: 38,
              fontFamily: "var(--font-heading)",
              fontWeight: 400,
              marginBottom: 14,
              color: "var(--text-primary)",
            }}>
              Everything you need for a{" "}
              <span className="gradient-text">healthier mind</span>
            </h2>
            <p style={{
              color: "var(--text-secondary)",
              marginBottom: 56,
              fontSize: 17,
              maxWidth: 500,
              margin: "0 auto 56px",
              lineHeight: 1.7,
            }}>
              Built specifically for students and young adults across Africa
            </p>
          </motion.div>

          <div className="features-row">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="card card-hover"
                style={{
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 14,
                  cursor: "default",
                }}
              >
                <div
                  className="icon-circle icon-circle-lg"
                  style={{
                    background: f.bg,
                    color: f.color,
                    border: `1px solid ${f.color}18`,
                  }}
                >
                  {f.icon}
                </div>
                <h3 style={{
                  fontSize: 16, fontWeight: 700,
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-accent)",
                }}>
                  {f.title}
                </h3>
                <p style={{
                  fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65,
                }}>
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" style={{ padding: "40px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: 56 }}
          >
            <h2 style={{
              fontSize: 38,
              fontFamily: "var(--font-heading)",
              fontWeight: 400,
              marginBottom: 14,
              color: "var(--text-primary)",
            }}>
              How it{" "}
              <span className="gradient-text">works</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 17 }}>
              Three simple steps to a calmer you
            </p>
          </motion.div>

          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { step: "01", title: "Sign up for free", desc: "Create your account in seconds — or continue anonymously.", icon: "🌱" },
              { step: "02", title: "Talk, write, or reflect", desc: "Chat with MindEase, journal your thoughts, or track your mood.", icon: "💬" },
              { step: "03", title: "Feel better over time", desc: "Build awareness, discover patterns, and find your calm.", icon: "🌿" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="card"
                style={{
                  padding: 32, flex: "1 1 260px",
                  maxWidth: 280, textAlign: "center",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
                <div style={{
                  fontSize: 12, fontWeight: 700, color: "var(--primary)",
                  marginBottom: 8, fontFamily: "var(--font-accent)",
                  letterSpacing: "1px",
                }}>STEP {s.step}</div>
                <h3 style={{
                  fontSize: 18, fontWeight: 600,
                  color: "var(--text-primary)", marginBottom: 8,
                  fontFamily: "var(--font-accent)",
                }}>{s.title}</h3>
                <p style={{
                  fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65,
                }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section style={{ padding: "40px 24px 80px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
          style={{
            maxWidth: 560, margin: "0 auto",
            padding: "64px 48px", borderRadius: "var(--radius-xl)",
            boxShadow: "var(--shadow-lg)",
            position: "relative", overflow: "hidden",
            background: "linear-gradient(135deg, #FFFFFF 0%, rgba(45, 139, 95, 0.04) 100%)",
            border: "1px solid rgba(45, 139, 95, 0.12)",
          }}
        >
          {/* Decorative */}
          <div style={{
            position: "absolute", top: -40, right: -40,
            width: 160, height: 160, borderRadius: "50%",
            background: "rgba(45, 139, 95, 0.06)", filter: "blur(40px)",
            pointerEvents: "none",
          }} />

          <div style={{ fontSize: 40, marginBottom: 16 }}>🌿</div>
          <h2 style={{
            fontSize: 38,
            fontFamily: "var(--font-heading)",
            fontWeight: 400,
            color: "var(--text-primary)",
            marginBottom: 14,
            position: "relative",
          }}>
            Ready to feel{" "}
            <span className="gradient-text">lighter?</span>
          </h2>
          <p style={{
            color: "var(--text-secondary)",
            marginBottom: 36,
            fontSize: 16, lineHeight: 1.75,
            position: "relative",
          }}>
              Join students who found a safe space to breathe, study smarter, and grow.
          </p>
          <button
            onClick={() => router.push("/signup")}
            className="btn btn-primary btn-lg"
            style={{ position: "relative" }}
          >
            Start for free — no card needed
          </button>
        </motion.div>
      </section>

      {/* ─── Footer ─── */}
      <footer style={{
        padding: "28px 32px",
        textAlign: "center",
        borderTop: "1px solid var(--border-subtle)",
        color: "var(--text-muted)",
        fontSize: 13,
        position: "relative",
        zIndex: 1,
      }}>
        <p>🌿 MindEase — Breathe. Study. Grow.</p>
        <p style={{ marginTop: 4 }}>Powered by Google Gemma 4 · Built for Nigerian & African students</p>
      </footer>
    </main>
  );
}