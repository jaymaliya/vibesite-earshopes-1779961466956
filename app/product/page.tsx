"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";

const products = [
  { id: 1, img: "/product-1.jpg", name: "White Wired EarPods-Style Headphones", description: "Pristine white wired in-ear headphones with sculpted design and minimalist clear case.", price: 1299 },
  { id: 2, img: "/product-2.jpg", name: "AKG Wired Headphones", description: "Sleek AKG matte black in-ear wired headphones deliver premium audio quality and style.", price: 300 },
  { id: 3, img: "/product-3.jpg", name: "Bose Wireless Earbuds", description: "Sleek dark charcoal Bose wireless earbuds with ergonomic design and secure fit.", price: 400 },
  { id: 4, img: "/product-4.jpg", name: "SONY In-Ear Headphones", description: "Premium charcoal black SONY in-ear headphones with refined design and reliable performance.", price: 500 },
];

const reviews = [
  { name: "A. Sharma", role: "Product Designer, Bengaluru", date: "12 Jan 2025", rating: 5, text: "These earphones have completely changed how I experience music on my commute. The clarity is unreal for this price point. The sculpted form sits perfectly in the ear." },
  { name: "P. Mehta", role: "Software Engineer, Mumbai", date: "3 Feb 2025", rating: 5, text: "Build quality rivals earphones costing three times as much. The inline remote is precise and responsive. Minimal, premium, exactly what I wanted." },
  { name: "R. Krishnan", role: "Creative Director, Hyderabad", date: "28 Feb 2025", rating: 4, text: "Genuinely well-engineered. Sound isolation is superb and the case is satisfyingly tactile. Earshopes understands what audio accessories should feel like." },
];

const colorVariants = [
  { label: "White", value: "white", swatch: "#F5F5F5", border: "#CCCCCC" },
  { label: "Charcoal Black", value: "black", swatch: "#2B2B2B", border: "#1A1A1A" },
];

function StarRating({ count }: { count: number }) {
  return (
    <span style={{ display: "flex", gap: "2px" }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill={i <= count ? "#C6963C" : "#E5E5E5"}>
          <path d="M8 1.5l1.545 3.13 3.455.502-2.5 2.437.59 3.44L8 9.385 4.91 11.01l.59-3.44L3 5.132l3.455-.502z" />
        </svg>
      ))}
    </span>
  );
}

function ProductContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart() ?? { addItem: () => {} };

  const paramImg = searchParams.get("img") ? decodeURIComponent(searchParams.get("img")!) : null;
  const paramName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const paramPrice = searchParams.get("price") ? Number(searchParams.get("price")) : null;

  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? "White Wired EarPods-Style Headphones";
  const displayPrice = paramPrice ?? 1299;

  const matchedProduct = products.find(p => p.name === displayName);
  const displayDescription = matchedProduct?.description ?? "Pristine white wired in-ear headphones with sculpted design and minimalist clear case.";

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("white");
  const [addedState, setAddedState] = useState<"idle" | "added">("idle");
  const [showToast, setShowToast] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [imgZoomed, setImgZoomed] = useState(false);
  const [email, setEmail] = useState("");
  const [subSuccess, setSubSuccess] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { cart } = useCart() ?? { cart: [] };

  useEffect(() => {
    if (cart) setCartCount(cart.reduce((s: number, i: { quantity: number }) => s + i.quantity, 0));
  }, [cart]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = "1";
          (e.target as HTMLElement).style.transform = "translateY(0)";
        }
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => {
      (el as HTMLElement).style.cssText += "opacity:0;transform:translateY(28px);transition:opacity 0.6s ease,transform 0.6s ease;";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const handleAddToCart = () => {
    addItem({ id: String(matchedProduct?.id ?? 1), name: displayName, price: displayPrice, quantity, image: displayImg });
    setAddedState("added");
    setShowToast(true);
    setTimeout(() => setAddedState("idle"), 1500);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleBuyNow = () => {
    addItem({ id: String(matchedProduct?.id ?? 1), name: displayName, price: displayPrice, quantity, image: displayImg });
    router.push("/checkout");
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    } catch {}
    setSubSuccess(true);
    setEmail("");
  };

  const recommendedProducts = products.filter(p => p.name !== displayName).slice(0, 3);

  const avgRating = 4.7;
  const reviewCount = 128;

  return (
    <div style={{ fontFamily: "var(--font-body)", background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}>

      {/* CSS VARS + FONTS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        :root {
          --bg: #FAF9F7;
          --surface: #A67C28;
          --primary: #C6963C;
          --accent: #D4D4D4;
          --text: #1A1A1A;
          --muted: #B8A882;
          --font-heading: 'Syne', sans-serif;
          --font-body: 'Plus Jakarta Sans', sans-serif;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: var(--bg); }
        input:focus, button:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
        ::selection { background: var(--primary); color: #fff; }
      `}</style>

      {/* TOAST */}
      {showToast && (
        <div style={{
          position: "fixed", top: "80px", right: "24px", zIndex: 9999,
          background: "var(--text)", color: "#FAF9F7",
          padding: "12px 24px", borderRadius: "12px",
          fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500,
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          animation: "fadeInDown 0.3s ease",
          display: "flex", alignItems: "center", gap: "8px"
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="#C6963C" strokeWidth="1.5" />
            <path d="M5 8l2 2 4-4" stroke="#C6963C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Item added to cart
        </div>
      )}

      {/* LIGHTBOX */}
      {imgZoomed && (
        <div
          onClick={() => setImgZoomed(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 10000,
            background: "rgba(0,0,0,0.9)", display: "flex",
            alignItems: "center", justifyContent: "center", cursor: "zoom-out"
          }}
        >
          <img
            src={displayImg}
            alt={displayName}
            style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", borderRadius: "8px" }}
          />
          <button
            onClick={() => setImgZoomed(false)}
            style={{
              position: "absolute", top: "24px", right: "24px",
              background: "rgba(255,255,255,0.1)", border: "none",
              width: "48px", height: "48px", borderRadius: "50%",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 4l12 12M16 4L4 16" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9000, background: "#FAF9F7",
          transform: mobileMenuOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 300ms ease-out",
          display: "flex", flexDirection: "column", padding: "32px 24px"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px" }}>
            <img src="/logo.png" alt="Earshopes logo" style={{ height: "40px", objectFit: "contain", cursor: "pointer" }} onClick={() => { router.push("/"); setMobileMenuOpen(false); }} />
            <button onClick={() => setMobileMenuOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          {[
            { label: "Home", action: () => { router.push("/"); setMobileMenuOpen(false); } },
            { label: "Shop", action: () => { router.push("/shop"); setMobileMenuOpen(false); } },
            { label: "About", action: () => { setMobileMenuOpen(false); setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 100); } },
            { label: "Contact", action: () => { setMobileMenuOpen(false); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 100); } },
          ].map(item => (
            <button key={item.label} onClick={item.action} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-body)", fontSize: "24px", fontWeight: 500,
              color: "var(--text)", textAlign: "left", padding: "16px 0",
              borderBottom: "1px solid var(--accent)"
            }}>
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: navScrolled ? "var(--bg)" : "transparent",
        borderBottom: navScrolled ? "1px solid var(--accent)" : "none",
        transition: "background 200ms ease, border-color 200ms ease",
        padding: "0 24px", height: "72px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        maxWidth: "100%"
      }}>
        {/* Mobile hamburger */}
        <button
          className="hamburger"
          onClick={() => setMobileMenuOpen(true)}
          style={{
            display: "none", background: "none", border: "none",
            cursor: "pointer", padding: "8px", flexDirection: "column", gap: "5px"
          }}
        >
          <span style={{ display: "block", width: "22px", height: "2px", background: "var(--text)" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: "var(--text)" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: "var(--text)" }} />
        </button>

        <div style={{ padding: "4px 8px", borderRadius: "8px", background: navScrolled ? "transparent" : "rgba(255,255,255,0.08)" }}>
          <img src="/logo.png" alt="Earshopes logo" style={{ height: "40px", objectFit: "contain", cursor: "pointer" }} onClick={() => router.push("/")} />
        </div>

        {/* Desktop nav links */}
        <div className="desktop-nav" style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          {[
            { label: "Shop", action: () => router.push("/shop") },
            { label: "About", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
            { label: "Contact", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
          ].map(item => (
            <button key={item.label} onClick={item.action} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 500,
              color: navScrolled ? "var(--text)" : "var(--text)",
              position: "relative", padding: "4px 0",
              transition: "color 200ms ease"
            }}
            onMouseEnter={e => {
              const el = e.currentTarget.querySelector(".nav-underline") as HTMLElement;
              if (el) el.style.width = "100%";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget.querySelector(".nav-underline") as HTMLElement;
              if (el) el.style.width = "0%";
            }}
            >
              {item.label}
              <span className="nav-underline" style={{
                display: "block", position: "absolute", bottom: "0", left: "50%", transform: "translateX(-50%)",
                width: "0%", height: "2px", background: "var(--text)", transition: "width 200ms ease"
              }} />
            </button>
          ))}
        </div>

        {/* Cart icon */}
        <button
          onClick={() => router.push("/checkout")}
          style={{ position: "relative", background: "none", border: "none", cursor: "pointer", padding: "8px" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="var(--text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 6h18M16 10a4 4 0 01-8 0" stroke="var(--text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {cartCount > 0 && (
            <span style={{
              position: "absolute", top: "2px", right: "2px",
              width: "18px", height: "18px", borderRadius: "50%",
              background: "#1A1A1A", color: "#FAF9F7",
              fontSize: "10px", fontWeight: 700, fontFamily: "var(--font-body)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              {cartCount}
            </span>
          )}
        </button>

        <style>{`
          @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            .hamburger { display: flex !important; }
          }
        `}</style>
      </nav>

      {/* PRODUCT DETAIL SECTION */}
      <section style={{ paddingTop: "72px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "55fr 45fr",
          gap: "0",
          minHeight: "calc(100vh - 72px)"
        }}>
          {/* LEFT — Sticky image */}
          <div style={{
            position: "sticky",
            top: "72px",
            height: "calc(100vh - 72px)",
            padding: "48px 48px 48px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            background: "#F5F4F1"
          }}>
            {/* Main image */}
            <div
              style={{ flex: 1, overflow: "hidden", borderRadius: "16px", cursor: "zoom-in", background: "#FFFFFF", boxShadow: "0 10px 60px rgba(198,150,60,0.10)" }}
              onClick={() => setImgZoomed(true)}
            >
              <img
                src={displayImg}
                alt={displayName}
                style={{ width: "100%", height: "100%", objectFit: "contain", transition: "transform 0.6s ease", padding: "32px" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>

            {/* Zoom hint */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="var(--muted)" strokeWidth="1.5" />
                <path d="M11 11l3 3" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7 5v4M5 7h4" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span style={{ fontSize: "12px", color: "var(--muted)", fontFamily: "var(--font-body)" }}>Click to zoom</span>
            </div>
          </div>

          {/* RIGHT — Product info scrolls */}
          <div style={{ padding: "64px 48px 64px 48px", display: "flex", flexDirection: "column", gap: "32px" }}>

            {/* Breadcrumb */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "var(--muted)", fontFamily: "var(--font-body)" }}>
              <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "13px", fontFamily: "var(--font-body)" }}>Home</button>
              <span>/</span>
              <button onClick={() => router.push("/shop")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "13px", fontFamily: "var(--font-body)" }}>Shop</button>
              <span>/</span>
              <span style={{ color: "var(--text)" }}>{displayName}</span>
            </div>

            {/* Product name */}
            <div>
              <span style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 600, textTransform: "uppercase", color: "var(--primary)", fontFamily: "var(--font-body)" }}>
                EARSHOPES AUDIO
              </span>
              <h1 style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "var(--text)",
                marginTop: "12px"
              }}>
                {displayName}
              </h1>
            </div>

            {/* Rating + trust */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <StarRating count={5} />
                <span style={{ fontSize: "14px", color: "var(--muted)", fontFamily: "var(--font-body)" }}>
                  {avgRating} ({reviewCount} reviews)
                </span>
              </div>
              <span style={{ width: "1px", height: "16px", background: "var(--accent)", display: "inline-block" }} />
              <span style={{ fontSize: "13px", color: "var(--muted)", fontFamily: "var(--font-body)" }}>In Stock</span>
              <span style={{ width: "1px", height: "16px", background: "var(--accent)", display: "inline-block" }} />
              <span style={{ fontSize: "13px", color: "var(--muted)", fontFamily: "var(--font-body)" }}>Free shipping ₹499+</span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, color: "var(--text)" }}>
                ₹{displayPrice.toLocaleString("en-IN")}
              </span>
              <span style={{ fontSize: "13px", color: "var(--muted)", fontFamily: "var(--font-body)" }}>Inclusive of all taxes</span>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", background: "var(--accent)" }} />

            {/* Description */}
            <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: 1.7, color: "#4D4D4D" }}>
              {displayDescription}
            </p>

            {/* Color variant */}
            <div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text)", marginBottom: "12px" }}>
                Color: <span style={{ color: "var(--muted)", fontWeight: 400 }}>
                  {colorVariants.find(c => c.value === selectedColor)?.label}
                </span>
              </p>
              <div style={{ display: "flex", gap: "12px" }}>
                {colorVariants.map(cv => (
                  <button
                    key={cv.value}
                    onClick={() => setSelectedColor(cv.value)}
                    title={cv.label}
                    style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: cv.swatch,
                      border: selectedColor === cv.value ? "2px solid var(--text)" : `2px solid ${cv.border}`,
                      cursor: "pointer",
                      boxShadow: selectedColor === cv.value ? "0 0 0 3px var(--bg), 0 0 0 5px var(--text)" : "none",
                      transition: "box-shadow 150ms ease, border-color 150ms ease"
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text)", marginBottom: "12px" }}>Quantity</p>
              <div style={{ display: "flex", alignItems: "center", gap: "0", border: "1px solid var(--accent)", borderRadius: "12px", width: "fit-content", overflow: "hidden" }}>
                <button
                  onClick={() => { setQuantity(q => Math.max(1, q - 1)); }}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.96)")}
                  onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
                  style={{
                    width: "44px", height: "44px", background: "#F2F2F2", border: "none",
                    cursor: "pointer", fontSize: "20px", color: "var(--text)", fontWeight: 400,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "transform 80ms ease"
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                <span style={{
                  width: "52px", textAlign: "center", fontFamily: "var(--font-body)",
                  fontSize: "16px", fontWeight: 600, color: "var(--text)"
                }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.96)")}
                  onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
                  style={{
                    width: "44px", height: "44px", background: "#F2F2F2", border: "none",
                    cursor: "pointer", fontSize: "20px", color: "var(--text)", fontWeight: 400,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "transform 80ms ease"
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3v10M3 8h10" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                onClick={handleAddToCart}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                style={{
                  width: "100%", height: "56px",
                  background: addedState === "added" ? "#2B7A2B" : "var(--text)",
                  color: "#FAF9F7",
                  fontFamily: "var(--font-body)", fontSize: "16px", fontWeight: 600,
                  border: "none", borderRadius: "12px", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  transition: "transform 0.15s ease, background 0.2s ease",
                  boxShadow: "0 8px 32px rgba(26,26,26,0.18)"
                }}
              >
                {addedState === "added" ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M3 9l4 4 8-8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Added to Bag
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M4.5 1.5L3 4.5v10.5a1.5 1.5 0 001.5 1.5h9A1.5 1.5 0 0015 15V4.5L13.5 1.5z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                      <path d="M3 4.5h12M12 7.5a3 3 0 01-6 0" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    Add to Bag
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                style={{
                  width: "100%", height: "56px",
                  background: "transparent",
                  color: "var(--text)",
                  fontFamily: "var(--font-body)", fontSize: "16px", fontWeight: 600,
                  border: "2px solid var(--text)", borderRadius: "12px", cursor: "pointer",
                  transition: "transform 0.15s ease"
                }}
              >
                Buy Now
              </button>
            </div>

            {/* Trust chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {[
                { icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l1.5 10h9L14 2H2z" stroke="var(--primary)" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="6" cy="14" r="1" fill="var(--primary)" /><circle cx="11" cy="14" r="1" fill="var(--primary)" /></svg>, text: "Free Delivery" },
                { icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l1.5 4.5H14l-3.8 2.7 1.5 4.5L8 10l-3.7 2.7 1.5-4.5L2 5.5h4.5z" stroke="var(--primary)" strokeWidth="1.3" strokeLinejoin="round" /></svg>, text: "Authentic Product" },
                { icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="var(--primary)" strokeWidth="1.5" /><path d="M8 5v4l2.5 1.5" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>, text: "7-Day Returns" },
                { icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2l1 3h3l-2.5 1.8 1 3L8 8l-2.5 1.8 1-3L4 5h3z" fill="var(--primary)" /></svg>, text: "Made in India" },
              ].map(chip => (
                <div key={chip.text} style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  padding: "8px 14px", borderRadius: "9999px",
                  border: "1px solid var(--accent)", background: "#FFFFFF",
                  fontSize: "12px", fontFamily: "var(--font-body)", fontWeight: 500, color: "var(--text)"
                }}>
                  {chip.icon}
                  {chip.text}
                </div>
              ))}
            </div>

            {/* Spec accordion-style details */}
            <div style={{ borderTop: "1px solid var(--accent)", paddingTop: "24px" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "16px", fontWeight: 600, color: "var(--text)", marginBottom: "16px" }}>Product Details</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  ["Type", "Wired In-Ear"],
                  ["Driver Size", "11mm Dynamic"],
                  ["Frequency Response", "20Hz – 20kHz"],
                  ["Cable Length", "1.2m"],
                  ["Connector", "3.5mm Gold-Plated"],
                  ["Inline Remote", "3-Button with Mic"],
                  ["Weight", "18g"],
                ].map(([key, val]) => (
                  <div key={key} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "10px 0", borderBottom: "1px solid #F0EDE8"
                  }}>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--muted)", fontWeight: 400 }}>{key}</span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--text)", fontWeight: 500 }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* RESPONSIVE OVERRIDE */}
        <style>{`
          @media (max-width: 768px) {
            .product-detail-grid { grid-template-columns: 1fr !important; }
            .product-image-sticky { position: relative !important; top: auto !important; height: auto !important; min-height: 340px !important; padding: 24px !important; }
            .product-info-col { padding: 32px 20px !important; }
          }
        `}</style>
      </section>

      {/* REVIEWS SECTION */}
      <section className="reveal" id="reviews" style={{ padding: "96px 32px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <span style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 600, textTransform: "uppercase", color: "var(--primary)", fontFamily: "var(--font-body)" }}>
              USER REVIEWS
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 700, letterSpacing: "-0.02em",
              color: "var(--text)", marginTop: "8px"
            }}>
              What people are saying
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <StarRating count={5} />
            <span style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 600, color: "var(--text)" }}>4.7</span>
            <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--muted)" }}>({reviewCount} reviews)</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: "#FFFFFF", borderRadius: "16px",
                padding: "32px", border: "1px solid var(--accent)",
                boxShadow: "0 4px 24px rgba(198,150,60,0.07)",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)"
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(198,150,60,0.15)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(198,150,60,0.07)";
              }}
            >
              <StarRating count={rev.rating} />
              <p style={{
                fontFamily: "var(--font-body)", fontSize: "15px",
                lineHeight: 1.7, color: "#4D4D4D",
                marginTop: "16px", fontStyle: "italic"
              }}>
                "{rev.text}"
              </p>
              <div style={{ marginTop: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--primary), var(--surface))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-heading)", fontSize: "16px",
                  fontWeight: 700, color: "#FAF9F7"
                }}>
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>{rev.name}</p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)" }}>{rev.role}</p>
                </div>
                <span style={{ marginLeft: "auto", fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)" }}>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* YOU MIGHT ALSO LIKE */}
      <section className="reveal" style={{
        padding: "96px 32px",
        background: "#F5F4F1",
        maxWidth: "100%"
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px" }}>
            <span style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 600, textTransform: "uppercase", color: "var(--primary)", fontFamily: "var(--font-body)" }}>
              EXPLORE MORE
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 700, letterSpacing: "-0.02em",
              color: "var(--text)", marginTop: "8px"
            }}>
              You might also like
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {recommendedProducts.map((p, i) => (
              <article
                key={p.id}
                className="reveal"
                onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
                style={{
                  cursor: "pointer", background: "#FFFFFF",
                  borderRadius: "16px", border: "1px solid var(--accent)",
                  overflow: "hidden",
                  boxShadow: "0 4px 24px rgba(198,150,60,0.07)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)"
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(198,150,60,0.15)";
                  const img = (e.currentTarget as HTMLElement).querySelector("img");
                  if (img) img.style.transform = "scale(1.05)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(198,150,60,0.07)";
                  const img = (e.currentTarget as HTMLElement).querySelector("img");
                  if (img) img.style.transform = "scale(1)";
                }}
              >
                <div style={{ overflow: "hidden", aspectRatio: "1/1", background: "#F8F8F6" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "contain", padding: "24px", transition: "transform 0.6s ease" }}
                  />
                </div>
                <div style={{ padding: "20px 24px 24px" }}>
                  <h3 style={{
                    fontFamily: "var(--font-heading)", fontSize: "16px",
                    fontWeight: 600, color: "var(--text)", lineHeight: 1.3
                  }}>
                    {p.name}
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--muted)", marginTop: "6px", lineHeight: 1.5 }}>
                    {p.description}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px" }}>
                    <span style={{ fontFamily: "var(--font-heading)", fontSize: "18px", fontWeight: 700, color: "var(--text)" }}>
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 500,
                      color: "var(--primary)", textDecoration: "underline", textUnderlineOffset: "3px"
                    }}>
                      View Product →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "48px" }}>
            <button
              onClick={() => router.push("/shop")}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{
                padding: "16px 48px", borderRadius: "12px",
                background: "var(--text)", color: "#FAF9F7",
                fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 600,
                border: "none", cursor: "pointer",
                boxShadow: "0 8px 32px rgba(26,26,26,0.15)",
                transition: "transform 0.15s ease"
              }}
            >
              Browse All Products
            </button>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="contact" className="reveal" style={{
        padding: "96px 32px",
        background: "var(--text)"
      }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ fontSize: "11px", letterSpacing: "0.18em", fontWeight: 600, textTransform: "uppercase", color: "var(--primary)", fontFamily: "var(--font-body)" }}>
            STAY CONNECTED
          </span>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700, letterSpacing: "-0.02em",
            color: "#FAF9F7", marginTop: "12px", marginBottom: "16px"
          }}>
            Stay in the Loop.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", lineHeight: 1.6, color: "#CCCCCC", marginBottom: "40px" }}>
            Receive exclusive updates on new releases and offers.
          </p>

          {subSuccess ? (
            <div style={{
              padding: "20px 32px", borderRadius: "12px",
              background: "rgba(198,150,60,0.15)", border: "1px solid var(--primary)",
              color: "#FAF9F7", fontFamily: "var(--font-body)", fontSize: "16px"
            }}>
              ✓ Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "0", borderRadius: "8px", overflow: "hidden", border: "1px solid #444" }}>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{
                  flex: 1, height: "56px", padding: "0 20px",
                  background: "#2A2A2A", border: "none",
                  color: "#FFFFFF", fontFamily: "var(--font-body)", fontSize: "15px",
                  outline: "none"
                }}
              />
              <button
                type="submit"
                onMouseEnter={e => { (e.currentTarget.style.background = "#E5E5E5"); (e.currentTarget.style.transform = "translateY(-2px)"); }}
                onMouseLeave={e => { (e.currentTarget.style.background = "#FFFFFF"); (e.currentTarget.style.transform = "translateY(0)"); }}
                style={{
                  height: "56px", padding: "0 32px",
                  background: "#FFFFFF", border: "none",
                  color: "#1A1A1A", fontFamily: "var(--font-body)",
                  fontSize: "15px", fontWeight: 600, cursor: "pointer",
                  transition: "background 200ms ease, transform 200ms ease",
                  whiteSpace: "nowrap"
                }}
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" style={{
        background: "#111111",
        borderTop: "1px solid #2A2A2A",
        padding: "64px 32px 32px"
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "48px",
            marginBottom: "48px"
          }}>
            {/* Brand */}
            <div>
              <div style={{ padding: "4px 8px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", display: "inline-block", marginBottom: "16px" }}>
                <img src="/logo.png" alt="Earshopes logo" style={{ height: "32px", objectFit: "contain", opacity: 0.85 }} />
              </div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "#888888", lineHeight: 1.6, marginBottom: "20px" }}>
                Sound. Evolved.
              </p>
              <div style={{ display: "flex", gap: "16px" }}>
                {[
                  { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                  { label: "Twitter", path: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" },
                ].map(social => (
                  <button key={social.label} onClick={() => {}} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#888888">
                      <path d={social.path} />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#FAF9F7", marginBottom: "20px" }}>Shop</p>
              {["Wired Earbuds", "Wireless Earbuds", "Accessories"].map(link => (
                <button key={link} onClick={() => router.push("/shop")} style={{
                  display: "block", background: "none", border: "none", cursor: "pointer",
                  fontFamily: "var(--font-body)", fontSize: "14px", color: "#888888",
                  textAlign: "left", padding: "6px 0", transition: "color 200ms ease"
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#FAF9F7")}
                onMouseLeave={e => (e.currentTarget.style.color = "#888888")}
                >
                  {link}
                </button>
              ))}
            </div>

            {/* Explore */}
            <div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#FAF9F7", marginBottom: "20px" }}>Explore</p>
              {[
                { label: "Our Story", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
                { label: "Contact Support", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
                { label: "Privacy Policy", action: () => document.getElementById("privacy-policy")?.scrollIntoView({ behavior: "smooth" }) },
                { label: "Terms of Service", action: () => document.getElementById("terms-of-service")?.scrollIntoView({ behavior: "smooth" }) },
              ].map(item => (
                <button key={item.label} onClick={item.action} style={{
                  display: "block", background: "none", border: "none", cursor: "pointer",
                  fontFamily: "var(--font-body)", fontSize: "14px", color: "#888888",
                  textAlign: "left", padding: "6px 0", transition: "color 200ms ease"
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#FAF9F7")}
                onMouseLeave={e => (e.currentTarget.style.color = "#888888")}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Newsletter mini */}
            <div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#FAF9F7", marginBottom: "20px" }}>Stay Connected</p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "#888888", marginBottom: "16px", lineHeight: 1.5 }}>
                New releases and exclusive offers to your inbox.
              </p>
              <div style={{ display: "flex", gap: "0", borderRadius: "8px", overflow: "hidden", border: "1px solid #333" }}>
                <input
                  type="email"
                  placeholder="Email"
                  style={{
                    flex: 1, height: "44px", padding: "0 12px",
                    background: "#1A1A1A", border: "none",
                    color: "#FFFFFF", fontFamily: "var(--font-body)", fontSize: "13px",
                    outline: "none"
                  }}
                />
                <button style={{
                  height: "44px", padding: "0 16px",
                  background: "var(--primary)", border: "none",
                  color: "#FAF9F7", fontFamily: "var(--font-body)",
                  fontSize: "13px", fontWeight: 600, cursor: "pointer"
                }}>
                  →
                </button>
              </div>
            </div>
          </div>

          <div style={{
            borderTop: "1px solid #2A2A2A",
            paddingTop: "24px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: "16px"
          }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#555555" }}>
              © 2026 Earshopes. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              {["VISA", "MC", "UPI", "COD"].map(p => (
                <span key={p} style={{
                  fontFamily: "var(--font-body)", fontSize: "10px", fontWeight: 600,
                  color: "#555555", border: "1px solid #333", borderRadius: "4px",
                  padding: "4px 8px", letterSpacing: "0.05em"
                }}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE ADD TO CART BAR */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        padding: "12px 20px 20px",
        background: "var(--bg)",
        borderTop: "1px solid var(--accent)",
        display: "flex", alignItems: "center", gap: "16px",
        zIndex: 500,
        boxShadow: "0 -8px 32px rgba(0,0,0,0.08)"
      }}
      className="mobile-sticky-bar"
      >
        <div>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", color: "var(--muted)", marginBottom: "2px" }}>{displayName.split(" ").slice(0, 3).join(" ")}</p>
          <p style={{ fontFamily: "var(--font-heading)", fontSize: "18px", fontWeight: 700, color: "var(--text)" }}>
            ₹{displayPrice.toLocaleString("en-IN")}
          </p>
        </div>
        <button
          onClick={handleAddToCart}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          style={{
            flex: 1, height: "52px",
            background: addedState === "added" ? "#2B7A2B" : "var(--text)",
            color: "#FAF9F7",
            fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 600,
            border: "none", borderRadius: "12px", cursor: "pointer",
            transition: "transform 0.15s ease, background 0.2s ease"
          }}
        >
          {addedState === "added" ? "✓ Added to Bag" : "Add to Bag"}
        </button>
        <style>{`
          .mobile-sticky-bar { display: none; }
          @media (max-width: 768px) { .mobile-sticky-bar { display: flex !important; } }
        `}</style>
      </div>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 55fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)" }} />}>
      <ProductContent />
    </Suspense>
  );
}