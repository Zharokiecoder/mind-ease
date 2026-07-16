"use client";

import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="navbar"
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

          {/* Center nav links — desktop only, landing page only */}
          {isLanding && showAuth && (
            <div
              className="nav-links-desktop"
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

          {/* Right actions — desktop */}
          <div className="nav-actions-desktop" style={{ display: "flex", gap: 8, alignItems: "center" }}>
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

          {/* Hamburger button — mobile only */}
          <button
            className="nav-hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            style={{
              display: "none", /* shown via CSS on mobile */
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              color: "var(--text-primary)",
              zIndex: 60,
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* ─── Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(26, 43, 34, 0.4)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                zIndex: 55,
              }}
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="mobile-drawer"
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "min(320px, 85vw)",
                background: "var(--bg-card)",
                zIndex: 56,
                display: "flex",
                flexDirection: "column",
                boxShadow: "-8px 0 32px rgba(26, 43, 34, 0.15)",
                borderLeft: "1px solid var(--border-subtle)",
              }}
            >
              {/* Drawer header */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 24px",
                borderBottom: "1px solid var(--border-subtle)",
              }}>
                <span style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: 18,
                  color: "var(--text-primary)",
                }}>
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  style={{
                    background: "var(--bg-soft)",
                    border: "none",
                    cursor: "pointer",
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-secondary)",
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Nav links */}
              <div style={{ padding: "16px 24px", flex: 1, overflowY: "auto" }}>
                {isLanding && showAuth && (
                  <div style={{ marginBottom: 24 }}>
                    <div style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      marginBottom: 12,
                      fontFamily: "var(--font-accent)",
                    }}>
                      Navigation
                    </div>
                    {navLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        style={{
                          display: "block",
                          padding: "14px 16px",
                          borderRadius: 12,
                          color: "var(--text-primary)",
                          fontSize: 16,
                          fontWeight: 500,
                          textDecoration: "none",
                          transition: "background 0.2s",
                          marginBottom: 4,
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-soft)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}

                {/* Auth actions in drawer */}
                {showAuth && (
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    paddingTop: 16,
                    borderTop: isLanding ? "1px solid var(--border-subtle)" : "none",
                  }}>
                    <button
                      onClick={() => { router.push("/login"); setMobileOpen(false); }}
                      className="btn btn-secondary"
                      style={{ width: "100%", justifyContent: "center", padding: "14px 24px" }}
                    >
                      Log In
                    </button>
                    <button
                      onClick={() => { router.push("/signup"); setMobileOpen(false); }}
                      className="btn btn-primary"
                      style={{ width: "100%", justifyContent: "center", padding: "14px 24px" }}
                    >
                      Get Started
                    </button>
                  </div>
                )}

                {showLogout && (
                  <div style={{ paddingTop: 16 }}>
                    <button
                      onClick={() => { onLogout?.(); setMobileOpen(false); }}
                      className="btn btn-ghost"
                      style={{
                        width: "100%",
                        justifyContent: "center",
                        gap: 8,
                        padding: "14px 24px",
                        color: "var(--accent-coral)",
                      }}
                    >
                      <LogOut size={16} />
                      Sign out
                    </button>
                  </div>
                )}
              </div>

              {/* Drawer footer */}
              <div style={{
                padding: "16px 24px",
                borderTop: "1px solid var(--border-subtle)",
                textAlign: "center",
              }}>
                <span style={{
                  fontSize: 12,
                  color: "var(--text-muted)",
                }}>
                  🌿 MindEase — Breathe. Talk. Grow.
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
