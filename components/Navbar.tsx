"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [badgePulse, setBadgePulse] = React.useState(false);
  const prevTotal = React.useRef(totalItems);

  React.useEffect(() => {
    if (totalItems !== prevTotal.current) {
      setBadgePulse(true);
      const t = setTimeout(() => setBadgePulse(false), 400);
      prevTotal.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks: { label: string; action: () => void }[] = [
    { label: "Shop", action: () => { router.push("/shop"); setMenuOpen(false); } },
    {
      label: "Our Story",
      action: () => {
        setMenuOpen(false);
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Design",
      action: () => {
        setMenuOpen(false);
        document.getElementById("design")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Support",
      action: () => {
        setMenuOpen(false);
        document.getElementById("support")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "#FAF9F7",
          boxShadow: scrolled
            ? "0 2px 16px 0 rgba(198,150,60,0.10)"
            : "none",
          transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
          borderBottom: scrolled ? "1px solid #D4D4D4" : "1px solid transparent",
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          {/* Logo */}
          <div style={{ flex: "0 0 auto" }}>
            <img
              src="/logo.png"
              alt="Earshopes logo"
              style={{ height: "40px", objectFit: "contain", cursor: "pointer", display: "block" }}
              onClick={() => router.push("/")}
            />
          </div>

          {/* Desktop Nav Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flex: "1 1 auto",
              justifyContent: "center",
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <NavLink key={link.label} label={link.label} onClick={link.action} />
            ))}
          </div>

          {/* Right side: Cart + Hamburger */}
          <div
            style={{
              flex: "0 0 auto",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            {/* Cart */}
            <button
              aria-label={`Open cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              onClick={() => router.push("/checkout")}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                outline: "none",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "rgba(198,150,60,0.08)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "transparent")
              }
              onFocus={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.outline =
                  "2px solid #C6963C")
              }
              onBlur={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.outline = "none")
              }
            >
              {/* Shopping Bag SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4D4D4D"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>

              {/* Badge */}
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    width: "14px",
                    height: "14px",
                    borderRadius: "9999px",
                    backgroundColor: "#FF0000",
                    color: "#FFFFFF",
                    fontSize: "10px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    lineHeight: 1,
                    transform: badgePulse ? "scale(1.35)" : "scale(1)",
                    transition: "transform 0.2s cubic-bezier(0.4,0,0.2,1)",
                    pointerEvents: "none",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "8px",
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                outline: "none",
              }}
              className="show-mobile"
              onFocus={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.outline =
                  "2px solid #C6963C")
              }
              onBlur={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.outline = "none")
              }
            >
              {menuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Overlay Menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 49,
          backgroundColor: "#FAF9F7",
          display: "flex",
          flexDirection: "column",
          padding: "80px 32px 48px",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
          overflowY: "auto",
        }}
        className="mobile-overlay"
      >
        <nav
          aria-label="Mobile navigation"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              style={{
                background: "none",
                border: "none",
                textAlign: "left",
                padding: "16px 0",
                fontSize: "28px",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                color: "#1A1A1A",
                cursor: "pointer",
                borderBottom: "1px solid #D4D4D4",
                letterSpacing: "-0.5px",
                outline: "none",
              }}
              onFocus={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.color = "#C6963C")
              }
              onBlur={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.color = "#1A1A1A")
              }
            >
              {link.label}
            </button>
          ))}

          <button
            onClick={() => { router.push("/checkout"); setMenuOpen(false); }}
            style={{
              marginTop: "24px",
              background: "#C6963C",
              border: "none",
              borderRadius: "12px",
              padding: "16px 32px",
              fontSize: "16px",
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontWeight: 600,
              color: "#FAF9F7",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              outline: "none",
              transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")
            }
            onMouseDown={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)")
            }
            onMouseUp={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")
            }
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FAF9F7"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            View Cart {totalItems > 0 && `(${totalItems})`}
          </button>
        </nav>

        <div
          style={{
            marginTop: "auto",
            paddingTop: "32px",
            borderTop: "1px solid #D4D4D4",
          }}
        >
          <img
            src="/logo.png"
            alt="Earshopes logo"
            style={{ height: "32px", objectFit: "contain", opacity: 0.6 }}
          />
        </div>
      </div>

      {/* Responsive style rules via globals — inject Tailwind-compatible utility overrides */}
      <style
        // NOTE: This <style> is in the outer server boundary shell; actual client component avoids inline style blocks.
        // We suppress via dangerouslySetInnerHTML only at module boundary for responsive toggles.
        // This is a single-purpose responsive rule block, not a full stylesheet.
        dangerouslySetInnerHTML={{
          __html: `
            @media (min-width: 768px) {
              .hidden-mobile { display: flex !important; }
              .show-mobile { display: none !important; }
              .mobile-overlay { display: none !important; }
            }
            @media (max-width: 767px) {
              .hidden-mobile { display: none !important; }
              .show-mobile { display: flex !important; }
            }
          `,
        }}
      />
    </>
  );
}

function NavLink({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "8px 12px",
        fontSize: "16px",
        fontFamily: "Inter, sans-serif",
        fontWeight: 500,
        color: "#4D4D4D",
        outline: "none",
        position: "relative",
        whiteSpace: "nowrap",
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
    >
      {label}
      {/* Underline sliding from center */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "4px",
          left: "50%",
          transform: hovered ? "translateX(-50%) scaleX(1)" : "translateX(-50%) scaleX(0)",
          transformOrigin: "center",
          height: "2px",
          width: "calc(100% - 24px)",
          backgroundColor: "#1A1A1A",
          display: "block",
          transition: "transform 0.2s ease",
        }}
      />
    </button>
  );
}