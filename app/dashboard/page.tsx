"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MessageCircle, BarChart2, BookOpen,
  Moon, Sparkles
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [greeting, setGreeting] = useState("");
  const [greetingEmoji, setGreetingEmoji] = useState("☀️");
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
    if (hour < 12) { setGreeting("Good morning"); setGreetingEmoji("☀️"); }
    else if (hour < 17) { setGreeting("Good afternoon"); setGreetingEmoji("🌤️"); }
    else if (hour < 21) { setGreeting("Good evening"); setGreetingEmoji("🌅"); }
    else { setGreeting("Hey, night owl"); setGreetingEmoji("🌙"); }
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  if (loading) {
    return (
      <main style={{
        background: "var(--bg-main)", minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <motion.div
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: 48 }}
        >🌿</motion.div>
      </main>
    );
  }

  const username = user?.email?.split("@")[0] || "Friend";

  return (
    <main style={{
      background: "var(--bg-main)", minHeight: "100vh",
      paddingBottom: 100,
      position: "relative", overflow: "hidden"
    }}>
      {/* Decorative blobs */}
      <div className="blob blob-green" style={{ width: 400, height: 400, top: -120, right: -120 }} />
      <div className="blob blob-sage" style={{ width: 300, height: 300, bottom: 200, left: -100 }} />

      <Navbar showLogout onLogout={handleLogout} />

      <div className="container-narrow" style={{ paddingTop: 28, paddingBottom: 20, position: "relative", zIndex: 1 }}>

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 32 }}
        >
          <div className="badge badge-green" style={{ marginBottom: 16 }}>
            <Sparkles size={12} />
            Your safe space
          </div>

          <h1 style={{
            fontSize: 32,
            fontFamily: "var(--font-heading)",
            fontWeight: 400,
            color: "var(--text-primary)",
            marginBottom: 8,
            lineHeight: 1.2,
          }}>
            {greeting},{" "}
            <span className="gradient-text">{username}</span> {greetingEmoji}
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7 }}>
            Whatever you&apos;re carrying today — you don&apos;t have to carry it alone.
          </p>
        </motion.div>

        {/* Mood check-in strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card card-hover card-interactive mood-checkin-strip"
          style={{
            padding: "18px 22px",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderRadius: "var(--radius-lg)",
            flexWrap: "wrap",
            gap: 12,
          }}
          onClick={() => router.push("/mood")}
        >
          <div>
            <div style={{
              color: "var(--text-primary)", fontWeight: 600,
              fontSize: 15, marginBottom: 3,
              fontFamily: "var(--font-accent)",
            }}>
              How are you feeling today?
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: 13 }}>
              Tap to log your mood check-in
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["😄", "🙂", "😐", "😔", "😢"].map((e, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.3 }}
                style={{ fontSize: 24, cursor: "pointer" }}
                onClick={(ev) => {
                  ev.stopPropagation();
                  router.push("/mood");
                }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

          {/* Chat card — full width */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            onClick={() => router.push("/chat")}
            className="card card-interactive card-green"
            style={{
              gridColumn: "1 / -1",
              padding: 28,
              borderRadius: "var(--radius-lg)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative corner */}
            <div style={{
              position: "absolute", top: 0, right: 0,
              width: 140, height: 140,
              background: "linear-gradient(135deg, rgba(45, 139, 95, 0.06), transparent)",
              borderRadius: "0 var(--radius-lg) 0 70px",
              pointerEvents: "none",
            }} />

            <div
              className="icon-box icon-box-lg"
              style={{
                background: "var(--primary-subtle)",
                color: "var(--primary)",
                border: "1px solid rgba(45, 139, 95, 0.12)",
                marginBottom: 16,
              }}
            >
              <MessageCircle size={24} />
            </div>
            <div style={{
              fontWeight: 700, fontSize: 19,
              color: "var(--text-primary)",
              fontFamily: "var(--font-accent)",
              marginBottom: 6,
            }}>
              Talk to MindEase
            </div>
            <div style={{
              color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6, marginBottom: 18,
            }}>
              Start a conversation. MindEase listens, understands,
              and responds like a real friend — in your language.
            </div>
            <div className="btn btn-primary btn-sm" style={{ width: "fit-content" }}>
              Start chatting →
            </div>
          </motion.div>

          {/* Mood card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => router.push("/mood")}
            className="card card-interactive card-coral"
            style={{ padding: 22, borderRadius: "var(--radius-lg)" }}
          >
            <div
              className="icon-box icon-box-md"
              style={{
                background: "var(--accent-coral-subtle)",
                color: "var(--accent-coral)",
                border: "1px solid rgba(232, 115, 74, 0.12)",
                marginBottom: 14,
              }}
            >
              <BarChart2 size={20} />
            </div>
            <div style={{
              fontWeight: 600, fontSize: 15,
              color: "var(--text-primary)",
              fontFamily: "var(--font-accent)",
              marginBottom: 4,
            }}>
              Mood Tracker
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.5 }}>
              Track how you feel daily
            </div>
          </motion.div>

          {/* Journal card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            onClick={() => router.push("/journal")}
            className="card card-interactive card-blue"
            style={{ padding: 22, borderRadius: "var(--radius-lg)" }}
          >
            <div
              className="icon-box icon-box-md"
              style={{
                background: "var(--accent-blue-subtle)",
                color: "var(--accent-blue)",
                border: "1px solid rgba(74, 144, 217, 0.12)",
                marginBottom: 14,
              }}
            >
              <BookOpen size={20} />
            </div>
            <div style={{
              fontWeight: 600, fontSize: 15,
              color: "var(--text-primary)",
              fontFamily: "var(--font-accent)",
              marginBottom: 4,
            }}>
              Journal
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.5 }}>
              Write your thoughts privately
            </div>
          </motion.div>

          {/* Late Night Mode card — full width */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => router.push("/latenight")}
            className="card card-interactive card-teal"
            style={{
              gridColumn: "1 / -1",
              padding: 22,
              borderRadius: "var(--radius-lg)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              className="icon-box icon-box-md"
              style={{
                background: "var(--accent-teal-subtle)",
                color: "var(--accent-teal)",
                border: "1px solid rgba(58, 186, 180, 0.12)",
              }}
            >
              <Moon size={20} />
            </div>
            <div>
              <div style={{
                fontWeight: 600, fontSize: 15,
                color: "var(--text-primary)",
                fontFamily: "var(--font-accent)",
                marginBottom: 3,
              }}>
                Late Night Mode
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>
                Can&apos;t sleep? MindEase is here for those heavy nights 🌙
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
            textAlign: "center",
            marginTop: 40,
            color: "var(--text-muted)",
            fontSize: 14,
            fontStyle: "italic",
            lineHeight: 1.7,
            fontFamily: "var(--font-heading)",
          }}
        >
          &quot;You don&apos;t have to be okay all the time. You just have to keep going.&quot;
        </motion.div>
      </div>

      <BottomNav />
    </main>
  );
}