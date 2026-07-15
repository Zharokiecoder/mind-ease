"use client";

import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, MessageCircle, BookOpen, BarChart2 } from "lucide-react";

const tabs = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: MessageCircle, label: "Chat", path: "/chat" },
  { icon: BookOpen, label: "Journal", path: "/journal" },
  { icon: BarChart2, label: "Mood", path: "/mood" },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bottom-nav"
    >
      {tabs.map((tab) => {
        const isActive = pathname === tab.path;
        const Icon = tab.icon;
        return (
          <button
            key={tab.path}
            onClick={() => router.push(tab.path)}
            className={`bottom-nav-item ${isActive ? "active" : ""}`}
          >
            <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </motion.div>
  );
}
