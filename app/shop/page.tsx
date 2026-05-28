"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

const products = [
  { id: 1, img: "/product-1.jpg", name: "White Wired EarPods-Style Headphones", description: "Pristine white wired in-ear headphones with sculpted design and minimalist clear case.", price: 1299, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "AKG Wired Headphones", description: "Sleek AKG matte black in-ear wired headphones deliver premium audio quality and style.", price: 300, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "Bose Wireless Earbuds", description: "Sleek dark charcoal Bose wireless earbuds with ergonomic design and secure fit.", price: 400, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "SONY In-Ear Headphones", description: "Premium charcoal black SONY in-ear headphones with refined design and reliable", price: 500, badge: "" }
];

const FILTERS = ["All Products", "Wired Earbuds", "Wireless Earbuds", "Accessories"];

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();

  const [activeFilter, setActiveFilter] = useState("All Products");
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.opacity = "1";
            (e.target as HTMLElement).style.transform = "translateY(0)";
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      (el as HTMLElement).style.cssText +=
        "opacity:0;transform:translateY(28px);transition:opacity 0.6s ease,transform 0.6s ease;";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const handleAddToCart = (p: (typeof products)[0]) => {
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedIds((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedIds((prev) => ({ ...prev, [p.id]: false })), 1500);
  };

  const parallaxOffset = scrollY * -0.08;

  return (
    <main
      style={{
        backgroundColor: "var(--bg, #FAF9F7)",
        minHeight: "100vh",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* ── GOOGLE FONTS ── */}
      <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
      />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
        rel="stylesheet"
      />

      {/* ══════════════════════════════════════════════
          HERO — FULL_BLEED_OVERLAY
      ══════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          height: "72vh",
          minHeight: "520px",
          maxHeight: "780px",
          overflow: "hidden",
          backgroundColor: "#1A1A1A",
        }}
      >
        {/* Background product image with parallax */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${parallaxOffset}px)`,
            transition: "transform 0.05s linear",
          }}
        >
          <img
            src="/product-1.jpg"
            alt="Earshopes — White Wired EarPods-Style Headphones hero"
            style={{
              width: "100%",
              height: "110%",
              objectFit: "cover",
              objectPosition: "center 40%",
              opacity: heroLoaded ? 1 : 0,
              transition: "opacity 0.8s ease",
            }}
            onLoad={() => setHeroLoaded(true)}
          />
        </div>

        {/* Gradient scrim — left side text protection */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg, rgba(26,26,26,0.82) 0%, rgba(26,26,26,0.55) 45%, rgba(26,26,26,0.10) 75%, transparent 100%)",
          }}
        />

        {/* Eyebrow ticker strip at very top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: "rgba(198,150,60,0.92)",
            padding: "8px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "48px",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#FAF9F7",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            zIndex: 10,
          }}
        >
          <span>Free Shipping on Orders above ₹499</span>
          <span style={{ opacity: 0.6 }}>·</span>
          <span>Engineered in India</span>
          <span style={{ opacity: 0.6 }}>·</span>
          <span>4.8 ★ — 3,200+ Reviews</span>
        </div>

        {/* Hero text content */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            paddingLeft: "clamp(24px, 7vw, 96px)",
            paddingTop: "40px",
            zIndex: 5,
          }}
        >
          <div
            style={{
              maxWidth: "580px",
              opacity: heroLoaded ? 1 : 0,
              transform: heroLoaded ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--primary, #C6963C)",
                marginBottom: "16px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              The Collection
            </span>
            <h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#FAF9F7",
                margin: "0 0 20px 0",
              }}
            >
              Sound,
              <br />
              Perfected.
            </h1>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "rgba(250,249,247,0.75)",
                margin: "0 0 32px 0",
                maxWidth: "420px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
              }}
            >
              Every product in the Earshopes range is a study in restraint — designed to
              disappear into your day while the sound stays with you.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
              <button
                onClick={() =>
                  document.getElementById("product-grid")?.scrollIntoView({ behavior: "smooth" })
                }
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                style={{
                  height: "52px",
                  padding: "0 36px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  background: "var(--primary, #C6963C)",
                  color: "#FAF9F7",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  letterSpacing: "0.01em",
                  transition: "transform 0.15s ease",
                  boxShadow: "0 10px 30px -10px rgba(198,150,60,0.6)",
                }}
              >
                Shop Now
              </button>

              <button
                onClick={() => router.push("/checkout")}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(250,249,247,0.12)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                style={{
                  height: "52px",
                  padding: "0 28px",
                  borderRadius: "12px",
                  border: "1.5px solid rgba(250,249,247,0.35)",
                  cursor: "pointer",
                  background: "transparent",
                  color: "#FAF9F7",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  transition: "background-color 0.2s ease",
                }}
              >
                View Cart
              </button>
            </div>
          </div>
        </div>

        {/* Bottom fade into page bg */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "80px",
            background: "linear-gradient(to bottom, transparent, var(--bg, #FAF9F7))",
            zIndex: 6,
          }}
        />
      </section>

      {/* ══════════════════════════════════════════════
          FILTER PILLS + PRODUCT COUNT
      ══════════════════════════════════════════════ */}
      <section
        id="product-grid"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "64px 32px 24px",
        }}
      >
        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          {/* Filter pills */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            {FILTERS.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  onMouseEnter={(e) => {
                    if (!isActive)
                      (e.currentTarget.style.borderColor = "var(--primary, #C6963C)");
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive)
                      (e.currentTarget.style.borderColor = "#E0DEDA");
                  }}
                  style={{
                    height: "36px",
                    padding: "0 20px",
                    borderRadius: "9999px",
                    border: isActive
                      ? "1.5px solid var(--text, #1A1A1A)"
                      : "1.5px solid #E0DEDA",
                    cursor: "pointer",
                    background: isActive ? "var(--text, #1A1A1A)" : "transparent",
                    color: isActive ? "#FAF9F7" : "var(--muted, #B8A882)",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.8125rem",
                    letterSpacing: "0.01em",
                    transition: "border-color 0.2s ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>

          {/* Product count */}
          <span
            style={{
              fontSize: "0.8125rem",
              color: "var(--muted, #B8A882)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
            }}
          >
            {products.length} products
          </span>
        </div>

        {/* Section heading */}
        <div className="reveal" style={{ marginBottom: "48px" }}>
          <span
            style={{
              display: "block",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--primary, #C6963C)",
              marginBottom: "12px",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Earshopes Range
          </span>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 700,
              letterSpacing: "-0.015em",
              lineHeight: 1.1,
              color: "var(--text, #1A1A1A)",
              margin: 0,
            }}
          >
            All Products
          </h2>
        </div>

        {/* ══════════════════════════════════════════════
            PRODUCT GRID — MINIMAL_BELOW cards
        ══════════════════════════════════════════════ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "32px",
            paddingBottom: "96px",
          }}
        >
          {products.map((p, i) => {
            const isHovered = hoveredId === p.id;
            const isAdded = addedIds[p.id];

            return (
              <article
                key={p.id}
                className="reveal"
                style={{
                  opacity: 0,
                  transform: "translateY(28px)",
                  transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
                  cursor: "pointer",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #E8E5E0",
                  backgroundColor: "#FFFFFF",
                  boxShadow: isHovered
                    ? "0 20px 50px -12px rgba(198,150,60,0.22)"
                    : "0 4px 20px -8px rgba(26,26,26,0.10)",
                  transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                  transition:
                    "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  position: "relative",
                }}
                onMouseEnter={() => setHoveredId(p.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  router.push(
                    `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                  )
                }
              >
                {/* Product image — 4:5 portrait */}
                <div
                  style={{
                    overflow: "hidden",
                    aspectRatio: "4/5",
                    backgroundColor: "#F8F7F4",
                    position: "relative",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      transform: isHovered ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.6s ease",
                    }}
                  />

                  {/* "Quick View" ghost button slides up on hover */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "16px",
                      display: "flex",
                      justifyContent: "center",
                      opacity: isHovered ? 1 : 0,
                      transform: isHovered ? "translateY(0)" : "translateY(8px)",
                      transition: "opacity 0.2s ease, transform 0.2s ease",
                      background:
                        "linear-gradient(to top, rgba(26,26,26,0.55) 0%, transparent 100%)",
                      pointerEvents: isHovered ? "auto" : "none",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(
                        `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                      );
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 500,
                        fontSize: "0.8125rem",
                        color: "#FAF9F7",
                        letterSpacing: "0.04em",
                        borderBottom: "1px solid rgba(250,249,247,0.5)",
                        paddingBottom: "2px",
                      }}
                    >
                      View Product
                    </span>
                  </div>
                </div>

                {/* Card text — MINIMAL_BELOW */}
                <div style={{ padding: "16px 16px 20px" }}>
                  {/* Name */}
                  <h3
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 600,
                      fontSize: "1rem",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.3,
                      color: "var(--text, #1A1A1A)",
                      margin: "0 0 4px 0",
                    }}
                  >
                    {p.name}
                  </h3>

                  {/* Descriptor */}
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 400,
                      lineHeight: 1.5,
                      color: "var(--muted, #B8A882)",
                      margin: "0 0 12px 0",
                      display: "-webkit-box",
                      WebkitLineClamp: 1,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {p.description}
                  </p>

                  {/* Price + Add to Cart row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.125rem",
                        color: "var(--text, #1A1A1A)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(p);
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      style={{
                        height: "36px",
                        padding: "0 16px",
                        borderRadius: "9999px",
                        border: isAdded
                          ? "1.5px solid var(--primary, #C6963C)"
                          : "1.5px solid var(--text, #1A1A1A)",
                        cursor: "pointer",
                        background: isAdded ? "var(--primary, #C6963C)" : "transparent",
                        color: isAdded ? "#FAF9F7" : "var(--text, #1A1A1A)",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.78125rem",
                        letterSpacing: "0.02em",
                        transition: "transform 0.15s ease, background 0.2s ease, color 0.2s ease, border-color 0.2s ease",
                        whiteSpace: "nowrap",
                        outline: "none",
                      }}
                    >
                      {isAdded ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          BRAND STRIP — subtle mid-page break
      ══════════════════════════════════════════════ */}
      <section
        className="reveal"
        style={{
          backgroundColor: "var(--text, #1A1A1A)",
          padding: "48px 32px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          <div>
            <span
              style={{
                display: "block",
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#FAF9F7",
              }}
            >
              Engineered for pure sound.
              <br />
              <span style={{ color: "var(--primary, #C6963C)" }}>Designed for life.</span>
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
              alignItems: "center",
            }}
          >
            {[
              { label: "4.8 ★", sub: "3,200+ Reviews" },
              { label: "₹299+", sub: "Free Shipping" },
              { label: "100%", sub: "India-Made" },
            ].map((t) => (
              <div key={t.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.5rem",
                    color: "var(--primary, #C6963C)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {t.label}
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.75rem",
                    color: "rgba(250,249,247,0.55)",
                    marginTop: "4px",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                  }}
                >
                  {t.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FEATURE TRIO
      ══════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "#F2F0ED",
          padding: "96px 32px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <div className="reveal" style={{ marginBottom: "56px", textAlign: "center" }}>
            <span
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--primary, #C6963C)",
                marginBottom: "12px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Why Earshopes
            </span>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
                color: "var(--text, #1A1A1A)",
                margin: 0,
              }}
            >
              Precision in every detail.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {[
              {
                icon: (
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="12" stroke="#1A1A1A" strokeWidth="1.8" fill="none" />
                    <path
                      d="M14 20c0-3.314 2.686-6 6-6s6 2.686 6 6-2.686 6-6 6"
                      stroke="#1A1A1A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle cx="20" cy="20" r="2" fill="#1A1A1A" />
                  </svg>
                ),
                headline: "Precision Audio Drivers",
                desc: "Micro-drivers calibrated for flat response. Every frequency reproduced faithfully — from sub-bass texture to crisp treble air.",
              },
              {
                icon: (
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <path
                      d="M20 6c-5 0-8 3.73-8 8.33 0 3.33 1.67 6.25 4.17 7.92V28h7.66V22.25c2.5-1.67 4.17-4.59 4.17-7.92C28 9.73 25 6 20 6z"
                      stroke="#1A1A1A"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 28h8M17.5 32h5"
                      stroke="#1A1A1A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M17 15c0-1.657 1.343-3 3-3"
                      stroke="#1A1A1A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
                headline: "Ergonomic Sculpted Fit",
                desc: "The organic earbud geometry follows your ear's natural contour. Wear for hours — you'll forget they're there.",
              },
              {
                icon: (
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <rect
                      x="8"
                      y="12"
                      width="24"
                      height="16"
                      rx="3"
                      stroke="#1A1A1A"
                      strokeWidth="1.8"
                      fill="none"
                    />
                    <path
                      d="M16 20h8M18 23h4"
                      stroke="#1A1A1A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle cx="27" cy="19" r="1.5" fill="#1A1A1A" />
                  </svg>
                ),
                headline: "Inline Remote Control",
                desc: "Tactile + and − buttons on the braided cable. Volume, track skipping, and call management — all at your fingertip.",
              },
            ].map((feat, i) => (
              <div
                key={feat.headline}
                className="reveal"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E8E5E0",
                  borderRadius: "16px",
                  padding: "40px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  transition:
                    "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 50px -12px rgba(198,150,60,0.22)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px -8px rgba(26,26,26,0.08)";
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "12px",
                    backgroundColor: "#F8F7F4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {feat.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: "1.0625rem",
                    letterSpacing: "-0.01em",
                    color: "var(--text, #1A1A1A)",
                    margin: 0,
                  }}
                >
                  {feat.headline}
                </h3>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                    color: "var(--muted, #B8A882)",
                    margin: 0,
                  }}
                >
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          NEWSLETTER — dark charcoal section
      ══════════════════════════════════════════════ */}
      <NewsletterSection />

      {/* ══════════════════════════════════════════════
          ABOUT SUMMARY — id="about"
      ══════════════════════════════════════════════ */}
      <section
        id="about"
        style={{
          backgroundColor: "var(--bg, #FAF9F7)",
          padding: "96px 32px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "60fr 40fr",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div className="reveal">
            <span
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--primary, #C6963C)",
                marginBottom: "16px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Our Story
            </span>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
                color: "var(--text, #1A1A1A)",
                margin: "0 0 24px 0",
              }}
            >
              Dedicated to the
              <br />
              craft of listening.
            </h2>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "var(--muted, #B8A882)",
                margin: "0 0 32px 0",
                maxWidth: "460px",
              }}
            >
              Earshopes was founded on a single conviction — that great audio
              shouldn't demand a premium price. Every product in our range is
              the result of obsessive material research, acoustic engineering,
              and a deep respect for the listener's intelligence.
            </p>
            <button
              onClick={() => router.push("/shop")}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "0 28px",
                height: "48px",
                borderRadius: "9999px",
                border: "1.5px solid var(--text, #1A1A1A)",
                backgroundColor: "transparent",
                color: "var(--text, #1A1A1A)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                transition: "transform 0.15s ease",
              }}
            >
              Browse All Products
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="#1A1A1A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div
            className="reveal"
            style={{
              overflow: "hidden",
              borderRadius: "16px",
              boxShadow: "0 16px 40px -12px rgba(198,150,60,0.18)",
            }}
          >
            <img
              src="/product-2.jpg"
              alt="Earshopes design close-up — precision engineering"
              style={{
                width: "100%",
                aspectRatio: "4/3",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.7s ease",
                filter: "saturate(0.8)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")
              }
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CONTACT ANCHOR
      ══════════════════════════════════════════════ */}
      <div id="contact" style={{ height: "1px" }} />
    </main>
  );
}

/* ── Newsletter as a sub-component to isolate useState ── */
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async () => {
    if (!email || !email.includes("@")) return;
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      style={{
        backgroundColor: "var(--text, #1A1A1A)",
        padding: "96px 32px",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <span
          style={{
            display: "block",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--primary, #C6963C)",
            marginBottom: "16px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          Newsletter
        </span>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
            fontWeight: 700,
            letterSpacing: "-0.015em",
            lineHeight: 1.15,
            color: "#FAF9F7",
            margin: "0 0 16px 0",
          }}
        >
          Stay in the Loop.
        </h2>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.65,
            color: "rgba(250,249,247,0.55)",
            margin: "0 0 40px 0",
          }}
        >
          Receive exclusive updates on new releases and offers.
        </p>

        {status === "success" ? (
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "1rem",
              color: "var(--primary, #C6963C)",
              fontWeight: 600,
            }}
          >
            ✓ You're subscribed. Welcome to the loop.
          </p>
        ) : (
          <div
            style={{
              display: "flex",
              gap: "0",
              maxWidth: "480px",
              margin: "0 auto",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid rgba(250,249,247,0.15)",
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              style={{
                flex: 1,
                height: "52px",
                padding: "0 20px",
                backgroundColor: "rgba(250,249,247,0.07)",
                border: "none",
                color: "#FAF9F7",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.9375rem",
                outline: "none",
              }}
            />
            <button
              onClick={handleSubscribe}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--primary, #C6963C)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#FAF9F7")
              }
              style={{
                height: "52px",
                padding: "0 28px",
                border: "none",
                backgroundColor: "#FAF9F7",
                color: "var(--text, #1A1A1A)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                transition: "background-color 0.2s ease, color 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              {status === "loading" ? "..." : "Subscribe"}
            </button>
          </div>
        )}
        {status === "error" && (
          <p
            style={{
              marginTop: "12px",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.875rem",
              color: "#E07070",
            }}
          >
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </section>
  );
}