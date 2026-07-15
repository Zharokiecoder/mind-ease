"use client";

import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  showAuth?: boolean;
  showLogout?: boolean;
  onLogout?: () => void;
  transparent?: boolean;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar({ showAuth = false, showLogout = false, onLogout, transparent = false }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLanding = pathname === "/";

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: isLanding ? "fixed" : "sticky",
        top: 0,
        width: "100%",
        zIndex: 50,
        background: transparent ? "transparent" : "rgba(245, 247, 245, 0.88)",
        backdropFilter: transparent ? "none" : "blur(20px)",
        WebkitBackdropFilter: transparent ? "none" : "blur(20px)",
        borderBottom: transparent ? "none" : "1px solid var(--border-subtle)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => router.push("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {/* Leaf icon */}
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(45, 139, 95, 0.2)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89-.63.89-.3A17 17 0 0 0 17 8z" />
              <path d="M2 2c5 5 9.03 9.97 12 18" />
            </svg>
          </div>
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 400,
              fontSize: 20,
              color: "var(--text-primary)",
              letterSpacing: "-0.3px",
            }}
          >
            MindEase
          </span>
        </button>

        {/* Center nav links — landing page only */}
        {isLanding && showAuth && (
          <div
            className="nav-links"
            style={{
              display: "flex",
              gap: 32,
              alignItems: "center",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  color: "var(--text-secondary)",
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "color 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {/* Right actions */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {showAuth && (
            <>
              <button
                onClick={() => router.push("/login")}
                className="btn btn-ghost btn-sm"
              >
                Log In
              </button>
              <button
                onClick={() => router.push("/signup")}
                className="btn btn-primary btn-sm"
              >
                Get Started
              </button>
            </>
          )}

          {showLogout && (
            <button
              onClick={onLogout}
              className="btn btn-ghost btn-sm"
              style={{ gap: 6 }}
            >
              <LogOut size={15} />
              Sign out
            </button>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
