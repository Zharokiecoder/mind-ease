"use client";

import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Home, MessageCircle, BookMarked, Target, Grid3X3, X, BookOpen, BarChart2, Moon, Lightbulb, GraduationCap } from "lucide-react";
import { useState } from "react";

const MAIN_TABS = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: MessageCircle, label: "Chat", path: "/chat" },
  { icon: BookMarked, label: "Study", path: "/study-planner" },
  { icon: Target, label: "Goals", path: "/goals" },
  { icon: Grid3X3, label: "More", path: "__more__" },
];

const MORE_ITEMS = [
  { icon: BookOpen, label: "Journal", path: "/journal", color: "var(--accent-blue)", bg: "var(--accent-blue-subtle)" },
  { icon: BarChart2, label: "Mood", path: "/mood", color: "var(--accent-coral)", bg: "var(--accent-coral-subtle)" },
  { icon: Lightbulb, label: "Notes", path: "/notes", color: "var(--accent-pink)", bg: "var(--accent-pink-subtle)" },
  { icon: GraduationCap, label: "Campus", path: "/campus", color: "var(--accent-teal)", bg: "var(--accent-teal-subtle)" },
  { icon: Moon, label: "Relax", path: "/latenight", color: "var(--accent-sage)", bg: "var(--accent-sage-subtle)" },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  const allPaths = [...MAIN_TABS.map(t => t.path), ...MORE_ITEMS.map(m => m.path)];
  const isMoreActive = MORE_ITEMS.some(m => m.path === pathname);

  return (
    <>
      {/* More sheet backdrop */}
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMore(false)}
            style={{
              position: "fixed", inset: 0, zIndex: 48,
              background: "rgba(26, 43, 34, 0.3)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            }}
          />
        )}
      </AnimatePresence>

      {/* More sheet */}
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            style={{
              position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)",
              zIndex: 49, background: "var(--bg-card)",
              border: "1px solid var(--border-light)", borderRadius: "var(--radius-xl)",
              padding: "16px 12px", boxShadow: "var(--shadow-xl)",
              display: "flex", gap: 8,
              width: "calc(100% - 48px)", maxWidth: 360,
            }}
          >
            <button
              onClick={() => setShowMore(false)}
              style={{
                position: "absolute", top: -12, right: 12,
                width: 28, height: 28, borderRadius: "50%",
                background: "var(--bg-soft)", border: "1px solid var(--border-light)",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <X size={14} color="var(--text-muted)" />
            </button>

            {MORE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => { router.push(item.path); setShowMore(false); }}
                  style={{
                    flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                    gap: 6, padding: "10px 4px", borderRadius: "var(--radius-lg)",
                    background: isActive ? item.bg : "transparent",
                    border: isActive ? `1px solid ${item.color}20` : "none",
                    cursor: "pointer",
                  }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: item.bg, display: "flex", alignItems: "center", justifyContent: "center",
                    border: `1px solid ${item.color}20`,
                  }}>
                    <Icon size={18} color={item.color} strokeWidth={isActive ? 2.2 : 1.8} />
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: isActive ? item.color : "var(--text-muted)", fontFamily: "var(--font-body)" }}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom nav bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bottom-nav"
      >
        {MAIN_TABS.map((tab) => {
          const isMore = tab.path === "__more__";
          const isActive = isMore ? isMoreActive || showMore : pathname === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.path}
              onClick={() => {
                if (isMore) { setShowMore(prev => !prev); }
                else { setShowMore(false); router.push(tab.path); }
              }}
              className={`bottom-nav-item ${isActive ? "active" : ""}`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </motion.div>
    </>
  );
}
