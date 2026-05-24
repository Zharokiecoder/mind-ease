"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MessageCircle, BarChart2, BookOpen,
  Moon, LogOut, Sparkles
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [greeting, setGreeting] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push("/login");
        return;
      }
      setUser(data.user);
      setLoading(false);
    });

    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else if (hour < 21) setGreeting("Good evening");
    else setGreeting("Hey, night owl");
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  if (loading) {
    return (
      <main style={{
        background: "#12090f", minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: 32 }}>🧠</motion.div>
      </main>
    );
  }

  const username = user?.email?.split("@")[0] || "Friend";

  return (
    <main style={{
      background: "#12090f", minHeight: "100vh",
      padding: "0 0 40px"
    }}>

      {/* Header */}
      <div style={{
        padding: "20px 24px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(233,196,106,0.06)"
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

        <button
          onClick={handleLogout}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "none", border: "none",
            cursor: "pointer", color: "#6b5a63",
            fontSize: 13, padding: "8px 12px",
            borderRadius: 8
          }}>
          <LogOut size={15} />
          Sign out
        </button>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "32px 20px" }}>

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 36 }}>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(233,196,106,0.08)",
            border: "1px solid rgba(233,196,106,0.15)",
            padding: "5px 14px", borderRadius: 20, marginBottom: 14
          }}>
            <Sparkles size={12} color="#e9c46a" />
            <span style={{ color: "#e9c46a", fontSize: 12 }}>
              Your safe space
            </span>
          </div>

          <h1 style={{
            fontSize: 28, fontWeight: 800,
            color: "#fce4ec", marginBottom: 8, lineHeight: 1.2
          }}>
            {greeting},{" "}
            <span style={{
              background: "linear-gradient(135deg,#ff8fa3,#e9c46a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              {username} 👋
            </span>
          </h1>

          <p style={{ color: "#9d8a96", fontSize: 15, lineHeight: 1.6 }}>
            Whatever you're carrying today — you don't have to carry it alone.
          </p>
        </motion.div>

        {/* Mood check-in strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: "#1c1018",
            border: "1px solid rgba(233,196,106,0.1)",
            borderRadius: 16, padding: "16px 20px",
            marginBottom: 24,
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer"
          }}
          onClick={() => router.push("/mood")}>
          <div>
            <div style={{
              color: "#fce4ec", fontWeight: 600,
              fontSize: 15, marginBottom: 3
            }}>
              How are you feeling today?
            </div>
            <div style={{ color: "#6b5a63", fontSize: 13 }}>
              Tap to log your mood check-in
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["😄", "🙂", "😐", "😔", "😢"].map((e, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.3 }}
                style={{ fontSize: 22, cursor: "pointer" }}
                onClick={(ev) => {
                  ev.stopPropagation();
                  router.push("/mood");
                }}>
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12
        }}>

          {/* Chat card — full width */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            onClick={() => router.push("/chat")}
            whileHover={{ scale: 1.01 }}
            style={{
              gridColumn: "1 / -1",
              background: "linear-gradient(135deg,#1c0d14,#1a1008)",
              border: "1px solid rgba(201,24,74,0.2)",
              borderRadius: 18, padding: 24,
              cursor: "pointer",
              boxShadow: "0 0 40px rgba(201,24,74,0.08)"
            }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: "rgba(201,24,74,0.15)",
              display: "flex", alignItems: "center",
              justifyContent: "center", marginBottom: 14,
              color: "#ff8fa3"
            }}>
              <MessageCircle size={24} />
            </div>
            <div style={{
              fontWeight: 700, fontSize: 18,
              color: "#fce4ec", marginBottom: 6
            }}>
              Talk to MindEase
            </div>
            <div style={{
              color: "#9d8a96", fontSize: 14, lineHeight: 1.5
            }}>
              Start a conversation. MindEase listens, understands,
              and responds like a real friend — in your language.
            </div>
            <div style={{
              marginTop: 16, display: "inline-flex",
              alignItems: "center", gap: 6,
              background: "linear-gradient(135deg,#c9184a,#e9c46a)",
              padding: "8px 18px", borderRadius: 20,
              color: "white", fontSize: 13, fontWeight: 600
            }}>
              Start chatting →
            </div>
          </motion.div>

          {/* Mood card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => router.push("/mood")}
            whileHover={{ scale: 1.02 }}
            style={{
              background: "#1c1018",
              border: "1px solid rgba(233,196,106,0.08)",
              borderRadius: 18, padding: 20,
              cursor: "pointer"
            }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "rgba(233,196,106,0.1)",
              display: "flex", alignItems: "center",
              justifyContent: "center", marginBottom: 12,
              color: "#e9c46a"
            }}>
              <BarChart2 size={20} />
            </div>
            <div style={{
              fontWeight: 600, fontSize: 15,
              color: "#fce4ec", marginBottom: 4
            }}>
              Mood Tracker
            </div>
            <div style={{ color: "#6b5a63", fontSize: 13, lineHeight: 1.5 }}>
              Track how you feel daily
            </div>
          </motion.div>

          {/* Journal card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            onClick={() => router.push("/journal")}
            whileHover={{ scale: 1.02 }}
            style={{
              background: "#1c1018",
              border: "1px solid rgba(255,143,163,0.08)",
              borderRadius: 18, padding: 20,
              cursor: "pointer"
            }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "rgba(255,143,163,0.1)",
              display: "flex", alignItems: "center",
              justifyContent: "center", marginBottom: 12,
              color: "#ff8fa3"
            }}>
              <BookOpen size={20} />
            </div>
            <div style={{
              fontWeight: 600, fontSize: 15,
              color: "#fce4ec", marginBottom: 4
            }}>
              Journal
            </div>
            <div style={{ color: "#6b5a63", fontSize: 13, lineHeight: 1.5 }}>
              Write your thoughts privately
            </div>
          </motion.div>

          {/* Late Night Mode card — full width, goes to /latenight */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => router.push("/latenight")}
            whileHover={{ scale: 1.01 }}
            style={{
              gridColumn: "1 / -1",
              background: "#0d0a12",
              border: "1px solid rgba(79,156,249,0.1)",
              borderRadius: 18, padding: 20,
              cursor: "pointer",
              display: "flex", alignItems: "center", gap: 16
            }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "rgba(79,156,249,0.1)",
              display: "flex", alignItems: "center",
              justifyContent: "center", flexShrink: 0,
              color: "#4f9cf9"
            }}>
              <Moon size={20} />
            </div>
            <div>
              <div style={{
                fontWeight: 600, fontSize: 15,
                color: "#fce4ec", marginBottom: 3
              }}>
                Late Night Mode
              </div>
              <div style={{ color: "#6b5a63", fontSize: 13 }}>
                Can't sleep? MindEase is here for those heavy nights 🌙
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            textAlign: "center", marginTop: 36,
            color: "#4a3a42", fontSize: 13,
            fontStyle: "italic", lineHeight: 1.7
          }}>
          "You don't have to be okay all the time. You just have to keep going."
        </motion.div>
      </div>
    </main>
  );
}