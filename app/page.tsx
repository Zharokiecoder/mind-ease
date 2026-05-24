"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MessageCircle, BarChart2, BookOpen,
  Moon, Shield, Globe, ArrowRight, Sparkles
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  const features = [
    {
      icon: <MessageCircle size={22} />,
      title: "AI Conversations",
      desc: "Talk freely anytime. MindEase listens without judgment.",
      color: "rgba(201,24,74,0.12)",
      iconColor: "#ff8fa3"
    },
    {
      icon: <BarChart2 size={22} />,
      title: "Mood Tracking",
      desc: "Daily check-ins that reveal your emotional patterns.",
      color: "rgba(233,196,106,0.1)",
      iconColor: "#e9c46a"
    },
    {
      icon: <BookOpen size={22} />,
      title: "Journaling",
      desc: "Private reflections with AI-powered insights.",
      color: "rgba(201,24,74,0.12)",
      iconColor: "#ff8fa3"
    },
    {
      icon: <Moon size={22} />,
      title: "Late Night Mode",
      desc: "Calm support when nights get heavy.",
      color: "rgba(233,196,106,0.1)",
      iconColor: "#e9c46a"
    },
    {
      icon: <Shield size={22} />,
      title: "Private & Safe",
      desc: "Anonymous usage supported. Your data stays yours.",
      color: "rgba(201,24,74,0.12)",
      iconColor: "#ff8fa3"
    },
    {
      icon: <Globe size={22} />,
      title: "5 Languages",
      desc: "English, Pidgin, Hausa, Yoruba & Igbo.",
      color: "rgba(233,196,106,0.1)",
      iconColor: "#e9c46a"
    }
  ];

  return (
    <main style={{ background: "#12090f", minHeight: "100vh" }}>

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 50,
        background: "rgba(18,9,15,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(233,196,106,0.06)"
      }}>
        <div className="nav-inner" style={{
          maxWidth: 1100, margin: "0 auto",
          padding: "16px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg,#c9184a,#e9c46a)",
              display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 18
            }}>🧠</div>
            <span style={{
              fontWeight: 700, fontSize: 18,
              background: "linear-gradient(135deg,#ff8fa3,#e9c46a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>MindEase</span>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button
              onClick={() => router.push("/login")}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "#9d8a96", fontSize: 14, padding: "8px 16px"
              }}>
              Sign in
            </button>
            <button
              onClick={() => router.push("/signup")}
              style={{
                padding: "10px 22px", borderRadius: 22,
                fontSize: 14, fontWeight: 600,
                background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                color: "white", border: "none", cursor: "pointer",
                boxShadow: "0 6px 20px rgba(201,24,74,0.3)"
              }}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: "140px 24px 80px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}>

            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(233,196,106,0.08)",
              border: "1px solid rgba(233,196,106,0.2)",
              padding: "7px 18px", borderRadius: 20, marginBottom: 32
            }}>
              <Sparkles size={13} color="#e9c46a" />
              <span style={{ color: "#e9c46a", fontSize: 13 }}>
                Built for Nigeria & Africa
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-title" style={{
              fontSize: 54, fontWeight: 800, lineHeight: 1.12,
              marginBottom: 20, letterSpacing: "-0.5px", color: "#fce4ec"
            }}>
              You don't have to<br />
              <span style={{
                background: "linear-gradient(135deg,#ff8fa3,#e9c46a,#ff8fa3)",
                backgroundSize: "200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                carry it alone
              </span>
            </h1>

            <p style={{
              color: "#9d8a96", fontSize: 17, lineHeight: 1.75,
              margin: "0 auto 40px", maxWidth: 420
            }}>
              MindEase is your warm, private emotional companion.
              Talk freely, track your mood, and find calm — any time,
              in your language.
            </p>

            {/* CTAs */}
            <div className="hero-buttons" style={{
              display: "flex", gap: 14, justifyContent: "center",
              flexWrap: "wrap", marginBottom: 64
            }}>
              <button
                onClick={() => router.push("/signup")}
                style={{
                  padding: "15px 36px", borderRadius: 28,
                  fontSize: 16, fontWeight: 700,
                  background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                  color: "white", border: "none", cursor: "pointer",
                  boxShadow: "0 8px 24px rgba(201,24,74,0.3)",
                  display: "flex", alignItems: "center", gap: 8
                }}>
                Start for free
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => router.push("/chat")}
                style={{
                  padding: "15px 32px", borderRadius: 28,
                  background: "none", fontSize: 16, fontWeight: 500,
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#9d8a96", cursor: "pointer"
                }}>
                Try anonymously
              </button>
            </div>
          </motion.div>

          {/* Chat preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="chat-card"
            style={{
              background: "#1c1018",
              border: "1px solid rgba(233,196,106,0.1)",
              borderRadius: 20, padding: 24,
              maxWidth: 440, margin: "0 auto 80px",
              boxShadow: "0 0 40px rgba(201,24,74,0.1)"
            }}>

            {/* MindEase message */}
            <div style={{
              display: "flex", alignItems: "flex-start",
              gap: 10, marginBottom: 16
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: "linear-gradient(135deg,#c9184a,#e9c46a)",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 16
              }}>🧠</div>
              <div style={{
                background: "#231520", padding: "12px 16px",
                borderRadius: "14px 14px 14px 2px",
                fontSize: 14, color: "#e8d5da", lineHeight: 1.6,
                border: "1px solid rgba(255,255,255,0.04)", textAlign: "left"
              }}>
                Hey, I'm really glad you're here. What's on your mind today? 💛
              </div>
            </div>

            {/* User message */}
            <div style={{
              display: "flex", alignItems: "flex-start",
              gap: 10, justifyContent: "flex-end"
            }}>
              <div style={{
                background: "linear-gradient(135deg,#6b0f2a,#7d5a1a)",
                padding: "12px 16px",
                borderRadius: "14px 14px 2px 14px",
                fontSize: 14, color: "#fce4ec", lineHeight: 1.6,
                border: "1px solid rgba(201,24,74,0.2)", textAlign: "left"
              }}>
                I've been feeling really overwhelmed lately...
              </div>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: "#231520",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 16
              }}>😔</div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 16px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <h2 style={{
              fontSize: 36, fontWeight: 800, marginBottom: 12,
              color: "#fce4ec", textAlign: "center"
            }}>
              Everything you need to feel{" "}
              <span style={{
                background: "linear-gradient(135deg,#ff8fa3,#e9c46a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>better</span>
            </h2>
            <p style={{
              color: "#9d8a96", textAlign: "center",
              marginBottom: 48, fontSize: 16
            }}>
              Built specifically for students and young adults across Africa
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
               style={{
                background: "#1c1018",
                border: "1px solid rgba(233,196,106,0.08)",
                borderRadius: 16,
                width: "100%",
                height: 220,
                display: "flex",
               flexDirection: "column",
               justifyContent: "flex-end",
               padding: 24,
               transition: "all 0.3s ease"
}}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: f.color, color: f.iconColor,
                  display: "flex", alignItems: "center",
                  justifyContent: "center", marginBottom: 14,
                  flexShrink: 0
                }}>
                  {f.icon}
                </div>
                <h3 style={{
                  fontSize: 15, fontWeight: 700,
                  color: "#fce4ec", marginBottom: 6
                }}>
                  {f.title}
                </h3>
                <p style={{
                  fontSize: 13, color: "#9d8a96", lineHeight: 1.65
                }}>
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "60px 24px 80px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="cta-card"
          style={{
            maxWidth: 560, margin: "0 auto",
            padding: "60px 40px", borderRadius: 24,
            background: "linear-gradient(135deg,#1c0d14,#1a1008)",
            border: "1px solid rgba(201,24,74,0.15)",
            boxShadow: "0 0 60px rgba(201,24,74,0.08)"
          }}>
          <h2 className="cta-title" style={{
            fontSize: 36, fontWeight: 800,
            color: "#fce4ec", marginBottom: 14
          }}>
            Ready to feel{" "}
            <span style={{
              background: "linear-gradient(135deg,#ff8fa3,#e9c46a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>lighter?</span>
          </h2>
          <p style={{
            color: "#9d8a96", marginBottom: 36,
            fontSize: 15, lineHeight: 1.7
          }}>
            Join people who found a safe space to breathe, talk, and reset.
          </p>
          <button
            onClick={() => router.push("/signup")}
            style={{
              padding: "16px 44px", borderRadius: 28,
              fontSize: 16, fontWeight: 700,
              background: "linear-gradient(135deg,#c9184a,#e9c46a)",
              color: "white", border: "none", cursor: "pointer",
              boxShadow: "0 8px 24px rgba(201,24,74,0.3)"
            }}>
            Start for free — no card needed
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "24px 32px", textAlign: "center",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        color: "#4a3a42", fontSize: 13
      }}>
        <p>🧠 MindEase — Breathe. Talk. Reset.</p>
        <p style={{ marginTop: 4 }}>Built with ❤️ for Nigeria and Africa</p>
      </footer>

    </main>
  );
}