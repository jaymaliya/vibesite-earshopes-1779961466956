"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";

const products = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "White Wired EarPods-Style Headphones",
    description: "Pristine white wired in-ear headphones with sculpted design and minimalist clear case.",
    price: 1299,
  },
  {
    id: 2,
    img: "/product-2.jpg",
    name: "AKG Wired Headphones",
    description: "Sleek AKG matte black in-ear wired headphones deliver premium audio quality and style.",
    price: 300,
  },
  {
    id: 3,
    img: "/product-3.jpg",
    name: "Bose Wireless Earbuds",
    description: "Sleek dark charcoal Bose wireless earbuds with ergonomic design and secure fit.",
    price: 400,
  },
  {
    id: 4,
    img: "/product-4.jpg",
    name: "SONY In-Ear Headphones",
    description: "Premium charcoal black SONY in-ear headphones with refined design and reliable performance.",
    price: 500,
  },
];

const testimonials = [
  {
    quote: "These earphones have completely changed how I experience music on my commute. The clarity is unreal for this price point.",
    author: "A. Sharma",
    role: "Product Designer, Bengaluru",
  },
  {
    quote: "The sculpted form fits perfectly. Sound isolation is superb and the build quality rivals earphones costing three times as much.",
    author: "P. Mehta",
    role: "Software Engineer, Mumbai",
  },
  {
    quote: "Minimal, precise, and genuinely well-engineered. Earshopes understands what audio accessories should feel like.",
    author: "R. Krishnan",
    role: "Creative Director, Hyderabad",
  },
];

const features = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="14" stroke="#1A1A1A" strokeWidth="2" fill="none" />
        <path d="M18 24c0-3.314 2.686-6 6-6s6 2.686 6 6-2.686 6-6 6" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="24" r="2.5" fill="#1A1A1A" />
        <path d="M24 10v4M24 34v4M10 24h4M34 24h4" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    headline: "Precision Audio Drivers",
    desc: "Engineered micro-drivers reproduce sound exactly as the artist intended — every frequency balanced, every detail preserved.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 8c-6 0-10 4.477-10 10 0 4 2 7.5 5 9.5V34h10v-6.5c3-2 5-5.5 5-9.5 0-5.523-4-10-10-10z" stroke="#1A1A1A" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <path d="M19 34h10M21 38h6" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 18c0-2.21 1.79-4 4-4" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    headline: "Ergonomic Sculpted Fit",
    desc: "The organic earbud geometry follows the natural contour of the ear canal, delivering comfort over extended listening sessions.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="10" y="14" width="28" height="20" rx="4" stroke="#1A1A1A" strokeWidth="2" fill="none" />
        <path d="M20 22h8M22 26h4" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="33" cy="23" r="2" fill="#1A1A1A" />
        <path d="M18 34v4M30 34v4M15 38h18" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    headline: "Inline Remote Control",
    desc: "A slim, tactile inline remote gives you complete command — volume, playback, and calls — without reaching for your device.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialFading, setTestimonialFading] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [heroParallax, setHeroParallax] = useState(0);
  const [showcaseProgress, setShowcaseProgress] = useState(0);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Google Fonts injection
  useEffect(() => {
    const linkId = "earshopes-fonts";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  // Scroll reveal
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

  // Nav scroll + hero parallax + showcase scroll
  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY;
      setNavScrolled(sy > 80);
      setHeroParallax(sy * 0.08);

      if (showcaseRef.current) {
        const rect = showcaseRef.current.getBoundingClientRect();
        const total = showcaseRef.current.offsetHeight - window.innerHeight;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / total));
        setShowcaseProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Testimonial auto-cycle
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialFading(true);
      setTimeout(() => {
        setTestimonialIdx((i) => (i + 1) % testimonials.length);
        setTestimonialFading(false);
      }, 300);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const changeTestimonial = (dir: number) => {
    setTestimonialFading(true);
    setTimeout(() => {
      setTestimonialIdx((i) => (i + dir + testimonials.length) % testimonials.length);
      setTestimonialFading(false);
    }, 300);
  };

  const handleAddToCart = (p: (typeof products)[0]) => {
    addItem({ id: String(p.id), name: p.name, price: p.price, image: p.img, quantity: 1 });
    setAddedIds((prev) => new Set(prev).add(p.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(p.id);
        return next;
      });
    }, 1500);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch (_) {}
    setSubscribing(false);
    setSubscribed(true);
    setEmail("");
  };

  // Showcase feature labels
  const showcaseFeatures = [
    { label: "Ergonomic Sculpted Body", threshold: 0.1, side: "left" },
    { label: "Precision Audio Drivers", threshold: 0.35, side: "right" },
    { label: "Inline Remote Module", threshold: 0.6, side: "left" },
    { label: "Molded Protective Case", threshold: 0.82, side: "right" },
  ];

  const rotationDeg = showcaseProgress * 180;

  return (
    <div
      style={{
        background: "var(--bg, #FAF9F7)",
        color: "var(--text, #1A1A1A)",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "background 0.25s ease, border-color 0.25s ease",
          background: navScrolled ? "#FAF9F7" : "transparent",
          borderBottom: navScrolled ? "1px solid #E5E4E0" : "1px solid transparent",
          padding: "0 40px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ cursor: "pointer" }} onClick={() => router.push("/")}>
          <img
            src="/logo.png"
            alt="Earshopes logo"
            style={{ height: "36px", objectFit: "contain" }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "1.2rem",
              color: navScrolled ? "#1A1A1A" : "#1A1A1A",
              letterSpacing: "-0.02em",
            }}
          >
            Earshopes
          </span>
        </div>

        {/* Desktop nav */}
        <div
          style={{
            display: "flex",
            gap: "36px",
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {["Shop", "About", "Contact"].map((link) => (
            <button
              key={link}
              onClick={() => {
                if (link === "Shop") router.push("/shop");
                else if (link === "About")
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.9375rem",
                fontWeight: 500,
                color: "#1A1A1A",
                padding: "4px 0",
                position: "relative",
                transition: "color 0.2s ease",
              }}
            >
              {link}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              color: "#1A1A1A",
            }}
            aria-label="View cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setMobileNavOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "none",
            }}
            className="hamburger-btn"
            aria-label="Open menu"
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <line x1="0" y1="2" x2="22" y2="2" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="8" x2="22" y2="8" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="14" x2="22" y2="14" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile nav overlay */}
      {mobileNavOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#FAF9F7",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            padding: "24px 32px",
            animation: "slideInLeft 0.3s ease-out",
          }}
        >
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={() => setMobileNavOpen(false)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "40px" }}>
            {[
              { label: "Shop", action: () => { router.push("/shop"); setMobileNavOpen(false); } },
              { label: "About", action: () => { setMobileNavOpen(false); setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 300); } },
              { label: "Contact", action: () => { setMobileNavOpen(false); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 300); } },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.75rem",
                  color: "#1A1A1A",
                  textAlign: "left",
                  padding: "12px 0",
                  borderBottom: "1px solid #E5E4E0",
                  letterSpacing: "-0.02em",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── HERO — FULL_BLEED_OVERLAY ── */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          background: "#FAF9F7",
        }}
      >
        {/* Full-bleed product image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
          }}
        >
          <img
            src="/product-1.jpg"
            alt="White Wired EarPods-Style Headphones in clear case — hero shot"
            style={{
              position: "absolute",
              right: "0",
              top: "50%",
              width: "60%",
              maxWidth: "820px",
              objectFit: "cover",
              transform: `translateY(calc(-50% + ${heroParallax}px))`,
              transition: "transform 0.05s linear",
            }}
          />
          {/* Gradient scrim — left side for text legibility */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(250,249,247,0.98) 0%, rgba(250,249,247,0.9) 42%, rgba(250,249,247,0.2) 70%, rgba(250,249,247,0) 100%)",
            }}
          />
        </div>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px",
            width: "100%",
            paddingTop: "80px",
          }}
        >
          <div style={{ maxWidth: "580px" }}>
            <span
              style={{
                display: "inline-block",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#C6963C",
                marginBottom: "24px",
              }}
            >
              Engineered for pure sound
            </span>

            <h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#1A1A1A",
                margin: "0 0 24px",
              }}
            >
              Premium White Wired Earbuds.{" "}
              <span style={{ color: "#C6963C" }}>Crystal Clear Sound.</span>
            </h1>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1.125rem",
                lineHeight: 1.7,
                color: "#B8A882",
                marginBottom: "16px",
                maxWidth: "460px",
              }}
            >
              Sculpted for comfort. Tuned for precision. Every detail considered — from the organic earbud form to the tactile inline remote.
            </p>

            {/* Trust signals */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "16px",
                fontSize: "0.8125rem",
                color: "#B8A882",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 500,
                marginBottom: "36px",
                alignItems: "center",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ color: "#C6963C", letterSpacing: "1px" }}>★★★★★</span>
                4.8 from 2,340 reviews
              </span>
              <span style={{ color: "#D4D4D4" }}>·</span>
              <span>Made in India</span>
              <span style={{ color: "#D4D4D4" }}>·</span>
              <span>Free shipping above ₹499</span>
            </div>

            <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
              <button
                onClick={() => document.getElementById("manifesto")?.scrollIntoView({ behavior: "smooth" })}
                style={{
                  padding: "16px 40px",
                  background: "#1A1A1A",
                  color: "#FAF9F7",
                  border: "none",
                  borderRadius: "8px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer",
                  letterSpacing: "0.01em",
                  transition: "transform 0.15s ease, background 0.2s ease",
                  boxShadow: "0 10px 40px -12px rgba(26,26,26,0.35)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02) translateY(-2px)";
                  e.currentTarget.style.background = "#000";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
                  e.currentTarget.style.background = "#1A1A1A";
                }}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02) translateY(-2px)")}
              >
                Discover Clarity
              </button>

              <button
                onClick={() => router.push("/shop")}
                style={{
                  padding: "16px 36px",
                  background: "transparent",
                  color: "#1A1A1A",
                  border: "1.5px solid #1A1A1A",
                  borderRadius: "8px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer",
                  transition: "transform 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                Shop All
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: 0.5,
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.6875rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#1A1A1A",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, #1A1A1A, transparent)",
            }}
          />
        </div>
      </section>

      {/* ── BRAND_MANIFESTO ── */}
      <section
        id="manifesto"
        className="reveal"
        style={{
          background: "#F4F3F0",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px",
            display: "grid",
            gridTemplateColumns: "60fr 40fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#C6963C",
                display: "block",
                marginBottom: "20px",
              }}
            >
              Our Philosophy
            </span>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#1A1A1A",
                marginBottom: "28px",
              }}
            >
              Crafted with Precision.
            </h2>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "#B8A882",
                maxWidth: "520px",
                marginBottom: "24px",
              }}
            >
              Every Earshopes product begins as a question: what does truly considered audio design look like? The answer is always the same — ruthless simplicity, obsessive precision, and an unwillingness to compromise on the listening experience.
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "#B8A882",
                maxWidth: "520px",
              }}
            >
              From the organic sculpt of the earbud to the satisfying click of the inline remote, every detail carries intention. Sound, designed for real life.
            </p>
          </div>

          {/* Frameless square image bleeding to right edge */}
          <div
            style={{
              overflow: "hidden",
              aspectRatio: "1 / 1",
              marginRight: "-48px",
              boxShadow: "0 40px 80px -20px rgba(198,150,60,0.15)",
            }}
          >
            <img
              src="/product-1.jpg"
              alt="Close-up detail of Earshopes earbud sculpted form"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.7s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>
      </section>

      {/* ── FEATURE_TRIO ── */}
      <section
        className="reveal"
        style={{
          background: "#F2F2F2",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#C6963C",
                display: "block",
                marginBottom: "16px",
              }}
            >
              Why Earshopes
            </span>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#1A1A1A",
              }}
            >
              Design that earns its place.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "32px",
            }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                className="reveal"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E5E5E5",
                  borderRadius: "16px",
                  padding: "40px 32px",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  transitionDelay: `${i * 0.1}s`,
                  cursor: "default",
                  boxShadow: "0 8px 30px -10px rgba(198,150,60,0.12)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px -12px rgba(198,150,60,0.22)";
                  const icon = e.currentTarget.querySelector(".feature-icon") as HTMLElement;
                  if (icon) icon.style.transform = "rotateX(4deg) translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 30px -10px rgba(198,150,60,0.12)";
                  const icon = e.currentTarget.querySelector(".feature-icon") as HTMLElement;
                  if (icon) icon.style.transform = "rotateX(0deg) translateY(0)";
                }}
              >
                <div
                  className="feature-icon"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "28px",
                    transition: "transform 0.3s ease",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    letterSpacing: "-0.015em",
                    color: "#1A1A1A",
                    marginBottom: "14px",
                    textAlign: "center",
                  }}
                >
                  {f.headline}
                </h3>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.9375rem",
                    lineHeight: 1.65,
                    color: "#B8A882",
                    textAlign: "center",
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DESIGN_DETAIL_SHOWCASE ── */}
      <section
        ref={showcaseRef}
        style={{
          position: "relative",
          height: "300vh",
          background: "#FAF9F7",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle at 50% 50%, #FAFAFA 0%, #F2F2F2 100%)",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "40px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.7rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              color: "#B8A882",
            }}
          >
            Design Detail
          </span>

          {/* Rotating product */}
          <div
            style={{
              position: "relative",
              width: "460px",
              maxWidth: "90vw",
            }}
          >
            <div
              style={{
                perspective: "1000px",
              }}
            >
              <img
                src="/product-1.jpg"
                alt="Earshopes White Wired EarPods design detail showcase"
                style={{
                  width: "100%",
                  borderRadius: "24px",
                  transform: `rotateY(${rotationDeg}deg)`,
                  transition: "transform 0.1s linear",
                  backfaceVisibility: "hidden",
                  boxShadow: "0 40px 80px -20px rgba(198,150,60,0.18)",
                }}
              />
            </div>

            {/* Feature labels */}
            {showcaseFeatures.map((feat, i) => {
              const visible = showcaseProgress >= feat.threshold && showcaseProgress < feat.threshold + 0.22;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    top: `${20 + i * 18}%`,
                    [feat.side === "left" ? "left" : "right"]: "-200px",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(20px)",
                    transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
                    pointerEvents: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexDirection: feat.side === "left" ? "row" : "row-reverse",
                  }}
                >
                  <div
                    style={{
                      width: "80px",
                      height: "1px",
                      background: "#C6963C",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.9375rem",
                      color: "#1A1A1A",
                      letterSpacing: "-0.01em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {feat.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Scroll progress indicator */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "200px",
                height: "2px",
                background: "#E5E4E0",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${showcaseProgress * 100}%`,
                  background: "#C6963C",
                  transition: "width 0.1s linear",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.6875rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#B8A882",
              }}
            >
              Scroll to explore
            </span>
          </div>
        </div>
      </section>

      {/* ── PRODUCT_GRID ── */}
      <section
        className="reveal"
        style={{
          background: "#FAF9F7",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "64px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "#C6963C",
                  display: "block",
                  marginBottom: "16px",
                }}
              >
                Our Range
              </span>
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "#1A1A1A",
                }}
              >
                Sound, every way you want it.
              </h2>
            </div>
            <button
              onClick={() => router.push("/shop")}
              style={{
                padding: "14px 32px",
                background: "transparent",
                color: "#1A1A1A",
                border: "1.5px solid #1A1A1A",
                borderRadius: "8px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem",
                cursor: "pointer",
                transition: "transform 0.15s ease, background 0.2s ease, color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                e.currentTarget.style.background = "#1A1A1A";
                e.currentTarget.style.color = "#FAF9F7";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#1A1A1A";
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              Browse All Products
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "32px",
            }}
          >
            {products.map((p, i) => (
              <article
                key={p.id}
                className="reveal"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  transitionDelay: `${i * 0.08}s`,
                  boxShadow: "0 8px 30px -10px rgba(198,150,60,0.10)",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px -12px rgba(198,150,60,0.22)";
                  const qv = e.currentTarget.querySelector(".quick-view") as HTMLElement;
                  if (qv) { qv.style.opacity = "1"; qv.style.transform = "translateY(0)"; }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 30px -10px rgba(198,150,60,0.10)";
                  const qv = e.currentTarget.querySelector(".quick-view") as HTMLElement;
                  if (qv) { qv.style.opacity = "0"; qv.style.transform = "translateY(8px)"; }
                }}
              >
                <div
                  style={{ overflow: "hidden", background: "#F8F8F8", aspectRatio: "1 / 1" }}
                  onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>

                <div style={{ padding: "20px 20px 24px" }}>
                  <h3
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 600,
                      fontSize: "1rem",
                      color: "#1A1A1A",
                      marginBottom: "6px",
                      letterSpacing: "-0.01em",
                    }}
                    onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
                  >
                    {p.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "0.8125rem",
                      color: "#B8A882",
                      marginBottom: "12px",
                      lineHeight: 1.5,
                    }}
                  >
                    {p.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.125rem",
                        color: "#1A1A1A",
                      }}
                    >
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>

                    <button
                      className="quick-view"
                      onClick={(e) => { e.stopPropagation(); router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`); }}
                      style={{
                        opacity: 0,
                        transform: "translateY(8px)",
                        transition: "opacity 0.2s ease, transform 0.2s ease",
                        background: "transparent",
                        border: "1px solid #D4D4D4",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: "0.8125rem",
                        fontWeight: 500,
                        color: "#1A1A1A",
                        cursor: "pointer",
                      }}
                    >
                      View Product
                    </button>
                  </div>

                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(p); }}
                    style={{
                      marginTop: "12px",
                      width: "100%",
                      padding: "12px",
                      background: addedIds.has(p.id) ? "#C6963C" : "#1A1A1A",
                      color: "#FAF9F7",
                      border: "none",
                      borderRadius: "8px",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      cursor: "pointer",
                      transition: "transform 0.15s ease, background 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  >
                    {addedIds.has(p.id) ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── HEAR_FROM_USERS ── */}
      <section
        className="reveal"
        style={{
          background: "#F2F2F2",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.7rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#C6963C",
              marginBottom: "16px",
            }}
          >
            Hear from users
          </span>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.6rem, 3vw, 2.5rem)",
              letterSpacing: "-0.02em",
              color: "#1A1A1A",
              marginBottom: "56px",
              textAlign: "center",
            }}
          >
            Clarity speaks for itself.
          </h2>

          <div
            style={{
              width: "100%",
              maxWidth: "900px",
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "56px 64px",
              boxShadow: "0 20px 60px -20px rgba(198,150,60,0.12)",
              position: "relative",
            }}
          >
            <div
              style={{
                opacity: testimonialFading ? 0 : 1,
                transition: "opacity 0.4s ease",
              }}
            >
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1rem, 2vw, 1.25rem)",
                  lineHeight: 1.6,
                  color: "#1A1A1A",
                  textAlign: "center",
                  marginBottom: "28px",
                }}
              >
                "{testimonials[testimonialIdx].quote}"
              </p>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9375rem",
                  color: "#B8A882",
                  textAlign: "center",
                }}
              >
                — {testimonials[testimonialIdx].author}, {testimonials[testimonialIdx].role}
              </p>
            </div>

            {/* Navigation */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                marginTop: "40px",
              }}
            >
              <button
                onClick={() => changeTestimonial(-1)}
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: "#1A1A1A",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s ease, transform 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#000";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#1A1A1A";
                  e.currentTarget.style.transform = "scale(1)";
                }}
                aria-label="Previous testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M11 4L6 9l5 5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Dots */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {testimonials.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === testimonialIdx ? "24px" : "8px",
                      height: "8px",
                      borderRadius: "4px",
                      background: i === testimonialIdx ? "#C6963C" : "#D4D4D4",
                      transition: "width 0.3s ease, background 0.3s ease",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setTestimonialFading(true);
                      setTimeout(() => { setTestimonialIdx(i); setTestimonialFading(false); }, 300);
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => changeTestimonial(1)}
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: "#1A1A1A",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s ease, transform 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#000";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#1A1A1A";
                  e.currentTarget.style.transform = "scale(1)";
                }}
                aria-label="Next testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M7 4l5 5-5 5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section
        id="contact"
        className="reveal"
        style={{
          background: "#1A1A1A",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            padding: "0 48px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.7rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#C6963C",
              display: "block",
              marginBottom: "20px",
            }}
          >
            Stay connected
          </span>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "#FAF9F7",
              marginBottom: "20px",
            }}
          >
            Stay in the Loop.
          </h2>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "1.0625rem",
              lineHeight: 1.7,
              color: "#CCCCCC",
              marginBottom: "40px",
            }}
          >
            Receive exclusive updates on new releases and offers.
          </p>

          {subscribed ? (
            <div
              style={{
                padding: "20px 32px",
                background: "rgba(198,150,60,0.15)",
                borderRadius: "8px",
                border: "1px solid #C6963C",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1rem",
                color: "#C6963C",
                fontWeight: 500,
              }}
            >
              ✓ You're in. Welcome to Earshopes.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                gap: "0",
                borderRadius: "8px",
                overflow: "hidden",
                border: "1px solid #444",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                style={{
                  flex: 1,
                  height: "56px",
                  padding: "0 20px",
                  background: "#333333",
                  border: "none",
                  color: "#FAF9F7",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.9375rem",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={subscribing}
                style={{
                  height: "56px",
                  padding: "0 28px",
                  background: "#FAF9F7",
                  color: "#1A1A1A",
                  border: "none",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  cursor: "pointer",
                  transition: "transform 0.15s ease, background 0.2s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#E5E5E5";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#FAF9F7";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {subscribing ? "Subscribing…" : "Subscribe"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── ABOUT_US_SUMMARY ── */}
      <section
        id="about"
        className="reveal"
        style={{
          background: "#FAF9F7",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px",
            display: "grid",
            gridTemplateColumns: "60fr 40fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#C6963C",
                display: "block",
                marginBottom: "20px",
              }}
            >
              Our story
            </span>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#1A1A1A",
                marginBottom: "28px",
              }}
            >
              Our Story of Innovation.
            </h2>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "#B8A882",
                marginBottom: "20px",
                maxWidth: "520px",
              }}
            >
              Earshopes was founded on a single belief — that exceptional audio shouldn't demand a premium price. We push the boundaries of audio technology with elegant design, building products that are worthy of the music they carry.
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "#B8A882",
                maxWidth: "520px",
                marginBottom: "36px",
              }}
            >
              Dedicated to pushing the boundaries of audio technology with elegant design. Made with pride in India, trusted everywhere.
            </p>
            <button
              onClick={() => router.push("/shop")}
              style={{
                padding: "14px 36px",
                background: "#1A1A1A",
                color: "#FAF9F7",
                border: "none",
                borderRadius: "8px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem",
                cursor: "pointer",
                transition: "transform 0.15s ease, background 0.2s ease",
                boxShadow: "0 8px 30px -10px rgba(26,26,26,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                e.currentTarget.style.background = "#000";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.background = "#1A1A1A";
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              Explore Our Range
            </button>
          </div>

          <div
            style={{
              overflow: "hidden",
              borderRadius: "16px",
              boxShadow: "0 20px 60px -20px rgba(198,150,60,0.14)",
              aspectRatio: "4 / 3",
            }}
          >
            <img
              src="/product-2.jpg"
              alt="Earshopes design and innovation — close up of AKG wired headphones"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "saturate(0.7)",
                transition: "transform 0.7s ease, filter 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget.style.transform = "scale(1.04)");
                e.currentTarget.style.filter = "saturate(1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget.style.transform = "scale(1)");
                e.currentTarget.style.filter = "saturate(0.7)";
              }}
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        id="privacy-policy"
        style={{
          background: "#1A1A1A",
          padding: "80px 0 0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 48px 64px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "48px",
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{ cursor: "pointer", marginBottom: "16px" }}
              onClick={() => router.push("/")}
            >
              <img
                src="/logo.png"
                alt="Earshopes"
                style={{ height: "32px", objectFit: "contain", opacity: 0.85, marginBottom: "8px" }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
              <span
                style={{
                  display: "block",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.1rem",
                  color: "#FAF9F7",
                  letterSpacing: "-0.02em",
                }}
              >
                Earshopes
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.8125rem",
                color: "#B8A882",
                lineHeight: 1.6,
                marginBottom: "24px",
              }}
            >
              Sound. Evolved. Premium audio for every listener.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#B8A882", transition: "color 0.2s" }} onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C6963C")} onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#B8A882")}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* X/Twitter */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#B8A882", transition: "color 0.2s" }} onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C6963C")} onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#B8A882")}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.6875rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: "#FAF9F7",
                marginBottom: "20px",
              }}
            >
              Shop
            </h4>
            {["Wired Earbuds", "Wireless Earbuds", "Accessories"].map((item) => (
              <button
                key={item}
                onClick={() => router.push("/shop")}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.875rem",
                  color: "#B8A882",
                  cursor: "pointer",
                  padding: "6px 0",
                  textAlign: "left",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FAF9F7")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B8A882")}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Explore */}
          <div>
            <h4
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.6875rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: "#FAF9F7",
                marginBottom: "20px",
              }}
            >
              Explore
            </h4>
            {[
              { label: "About Us", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Contact Support", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.875rem",
                  color: "#B8A882",
                  cursor: "pointer",
                  padding: "6px 0",
                  textAlign: "left",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FAF9F7")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B8A882")}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: "#FAF9F7",
                marginBottom: "16px",
              }}
            >
              Stay Connected
            </h4>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.8125rem",
                color: "#B8A882",
                marginBottom: "16px",
                lineHeight: 1.6,
              }}
            >
              New arrivals, exclusive drops, and listening guides.
            </p>
            <form
              onSubmit={handleSubscribe}
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <input
                type="email"
                placeholder="Email address"
                style={{
                  height: "44px",
                  padding: "0 14px",
                  background: "#2A2A2A",
                  border: "1px solid #444",
                  borderRadius: "6px",
                  color: "#FAF9F7",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.875rem",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  height: "44px",
                  padding: "0 20px",
                  background: "#C6963C",
                  color: "#FAF9F7",
                  border: "none",
                  borderRadius: "6px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  transition: "transform 0.15s ease, background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#A67C28";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#C6963C";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom strip */}
        <div
          id="terms-of-service"
          style={{
            borderTop: "1px solid #2A2A2A",
            padding: "24px 48px",
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "0.75rem",
              color: "#666",
            }}
          >
            © 2026 Earshopes. All rights reserved. Made in India.
          </span>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <button
                key={link}
                onClick={() =>
                  document
                    .getElementById(link.toLowerCase().replace(" ", "-"))
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                style={{
                  background: "none",
                  border: "none",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.75rem",
                  color: "#666",
                  cursor: "pointer",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FAF9F7")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Responsive styles injected via style element — React 18 safe version using dangerouslySetInnerHTML in a noscript trick is not allowed. Using JS-based approach */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes slideInLeft {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
          @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            .hamburger-btn { display: flex !important; }
          }
          @media (max-width: 900px) {
            section > div[style*="gridTemplateColumns: '60fr 40fr'"],
            section > div[style*="gridTemplateColumns:'60fr 40fr'"] {
              grid-template-columns: 1fr !important;
            }
          }
        `,
        }}
      />
    </div>
  );
}