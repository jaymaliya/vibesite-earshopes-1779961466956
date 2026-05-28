"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart: items = [], removeItem, total } = useCart() ?? {};

  const subtotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 99;
  const orderTotal = subtotal + shipping;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [payData, setPayData] = useState<any>(null);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [upiTxnId, setUpiTxnId] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [paymentLaunched, setPaymentLaunched] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState("");

  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad/i.test(navigator.userAgent));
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

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Full name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Enter a valid email address.";
    if (!phone.trim() || !/^\d{10}$/.test(phone))
      errs.phone = "Enter a valid 10-digit phone number.";
    if (!address.trim()) errs.address = "Address is required.";
    if (!city.trim()) errs.city = "City is required.";
    if (!state.trim()) errs.state = "State is required.";
    if (!pin.trim() || !/^\d{6}$/.test(pin))
      errs.pin = "Enter a valid 6-digit PIN code.";
    return errs;
  }

  async function handleProceed() {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setPaying(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: orderTotal,
          customerName: name,
          customerPhone: phone,
          customerAddress: `${address} ${city} ${state} ${pin}`,
          items: JSON.stringify(
            items.map((i: any) => ({ name: i.name, qty: i.quantity, price: i.price }))
          ),
        }),
      });
      const data = await res.json();
      setPayData(data);
    } catch {
      setPaying(false);
    }
  }

  async function payNow() {
    if (typeof (window as any).PaymentRequest !== "undefined") {
      try {
        const req = new (window as any).PaymentRequest(
          [
            {
              supportedMethods: "https://tez.google.com/pay",
              data: {
                pa: payData.upiId,
                tr: payData.orderId,
                am: String(payData.amount),
                cu: "INR",
              },
            },
          ],
          {
            total: {
              label: "Total",
              amount: { currency: "INR", value: String(payData.amount) },
            },
          }
        );
        const canPay = await req.canMakePayment();
        if (canPay) {
          const response = await req.show();
          await response.complete("success");
          setPaymentLaunched(true);
          return;
        }
      } catch (_e) {}
    }
    window.location.href = `upi://pay?pa=${encodeURIComponent(payData.upiId)}&am=${payData.amount}&cu=INR`;
    setTimeout(() => setPaymentLaunched(true), 4000);
  }

  async function handleConfirm() {
    setConfirming(true);
    try {
      await fetch("/api/upi-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: payData.orderId,
          customerName: name,
          customerPhone: phone,
          customerAddress: `${address} ${city} ${state} ${pin}`,
          items: JSON.stringify(
            items.map((i: any) => ({ name: i.name, qty: i.quantity, price: i.price }))
          ),
          brandName: "Earshopes",
          amount: payData.amount,
          upiTxnId,
        }),
      });
      setPaid(true);
      if (typeof removeItem === "function") {
        items.forEach((i: any) => removeItem(i.id));
      }
    } catch {
      setConfirming(false);
    }
  }

  const inputStyle = (field: string) => ({
    width: "100%",
    height: "52px",
    padding: "0 16px",
    fontSize: "15px",
    fontFamily: "var(--font-body)",
    color: "var(--text)",
    background: "#FFFFFF",
    border: `1.5px solid ${errors[field] ? "#D94F3D" : "#E8E4DE"}`,
    borderRadius: "10px",
    outline: "none",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box" as const,
  });

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    fontFamily: "var(--font-body)",
    color: "var(--muted)",
    textTransform: "uppercase" as const,
    letterSpacing: "0.1em",
    marginBottom: "6px",
  };

  const errorStyle = {
    fontSize: "12px",
    color: "#D94F3D",
    marginTop: "4px",
    fontFamily: "var(--font-body)",
  };

  if (items.length === 0 && !paid) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          padding: "48px 24px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style={{ margin: "0 auto 24px" }}>
            <rect x="8" y="20" width="56" height="44" rx="8" stroke="#D4D4D4" strokeWidth="2.5" fill="none" />
            <path d="M24 20V16a12 12 0 0124 0v4" stroke="#D4D4D4" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M28 38h16M36 30v16" stroke="#C6963C" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              marginBottom: "12px",
            }}
          >
            Your cart is empty
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--muted)", lineHeight: 1.6, marginBottom: "32px" }}>
            Explore our collection and find something you love.
          </p>
          <button
            onClick={() => router.push("/shop")}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            style={{
              padding: "16px 40px",
              background: "var(--text)",
              color: "#FAF9F7",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "15px",
              letterSpacing: "0.02em",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "transform 0.15s ease",
            }}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "var(--font-body)" }}>
      {/* Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#FAF9F7",
          borderBottom: "1px solid #E8E4DE",
          padding: "0 48px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          onClick={() => router.push("/")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}
        >
          <img src="/logo.png" alt="Earshopes logo" style={{ height: "36px", objectFit: "contain" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--muted)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Secure Checkout
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" stroke="#B8A882" strokeWidth="1.5" fill="none" />
            <path d="M7 11V7a5 5 0 0110 0v4" stroke="#B8A882" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "24px 48px 0",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "13px",
          color: "var(--muted)",
          fontFamily: "var(--font-body)",
        }}
        className="reveal"
      >
        <span
          onClick={() => router.push("/")}
          style={{ cursor: "pointer", textDecoration: "underline", textDecorationColor: "#D4D4D4" }}
        >
          Home
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M9 18l6-6-6-6" stroke="#B8A882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span
          onClick={() => router.push("/shop")}
          style={{ cursor: "pointer", textDecoration: "underline", textDecorationColor: "#D4D4D4" }}
        >
          Shop
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M9 18l6-6-6-6" stroke="#B8A882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ color: "var(--text)", fontWeight: 600 }}>Checkout</span>
      </div>

      {/* Page Heading */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "32px 48px 40px",
        }}
        className="reveal"
      >
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: "var(--text)",
            marginBottom: "8px",
          }}
        >
          Complete your order
        </h1>
        <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.6 }}>
          Free shipping on orders above ₹500 · Secure UPI payment · 7-day returns
        </p>
      </div>

      {/* Main Grid */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 48px 96px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 420px)",
          gap: "48px",
          alignItems: "start",
        }}
      >
        {/* LEFT: Form */}
        <div className="reveal">
          {/* Contact Info */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "36px",
              marginBottom: "24px",
              boxShadow: "0 4px 24px -8px rgba(198,150,60,0.12)",
              border: "1px solid #F0EBE2",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ color: "#FAF9F7", fontSize: "13px", fontWeight: 700 }}>1</span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Contact Information
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrors((prev) => ({ ...prev, name: "" })); }}
                  placeholder="Arjun Sharma"
                  style={inputStyle("name")}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.name ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.name && <p style={errorStyle}>{errors.name}</p>}
              </div>

              <div>
                <label style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: "" })); }}
                  placeholder="arjun@example.com"
                  style={inputStyle("email")}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.email ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.email && <p style={errorStyle}>{errors.email}</p>}
              </div>

              <div>
                <label style={labelStyle}>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setErrors((prev) => ({ ...prev, phone: "" })); }}
                  placeholder="9876543210"
                  style={inputStyle("phone")}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.phone ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "36px",
              marginBottom: "24px",
              boxShadow: "0 4px 24px -8px rgba(198,150,60,0.12)",
              border: "1px solid #F0EBE2",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ color: "#FAF9F7", fontSize: "13px", fontWeight: 700 }}>2</span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Delivery Address
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Street Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => { setAddress(e.target.value); setErrors((prev) => ({ ...prev, address: "" })); }}
                  placeholder="42, MG Road, Koramangala"
                  style={inputStyle("address")}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.address ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.address && <p style={errorStyle}>{errors.address}</p>}
              </div>

              <div>
                <label style={labelStyle}>City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => { setCity(e.target.value); setErrors((prev) => ({ ...prev, city: "" })); }}
                  placeholder="Bengaluru"
                  style={inputStyle("city")}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.city ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.city && <p style={errorStyle}>{errors.city}</p>}
              </div>

              <div>
                <label style={labelStyle}>State</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => { setState(e.target.value); setErrors((prev) => ({ ...prev, state: "" })); }}
                  placeholder="Karnataka"
                  style={inputStyle("state")}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.state ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.state && <p style={errorStyle}>{errors.state}</p>}
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <label style={labelStyle}>PIN Code</label>
                <input
                  type="text"
                  value={pin}
                  onChange={(e) => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); setErrors((prev) => ({ ...prev, pin: "" })); }}
                  placeholder="560034"
                  style={{ ...inputStyle("pin"), maxWidth: "200px" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = errors.pin ? "#D94F3D" : "#E8E4DE")}
                />
                {errors.pin && <p style={errorStyle}>{errors.pin}</p>}
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "36px",
              boxShadow: "0 4px 24px -8px rgba(198,150,60,0.12)",
              border: "1px solid #F0EBE2",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ color: "#FAF9F7", fontSize: "13px", fontWeight: 700 }}>3</span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                Payment
              </h2>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 20px",
                background: "#FAF9F7",
                borderRadius: "10px",
                border: "1.5px solid var(--primary)",
                marginBottom: "24px",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="16" rx="3" stroke="#C6963C" strokeWidth="1.5" fill="none" />
                <path d="M2 9h20" stroke="#C6963C" strokeWidth="1.5" />
                <circle cx="7" cy="14" r="1.5" fill="#C6963C" />
                <circle cx="12" cy="14" r="1.5" fill="#C6963C" />
              </svg>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--text)",
                    margin: 0,
                  }}
                >
                  UPI Payment
                </p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)", margin: "2px 0 0" }}>
                  Google Pay · PhonePe · Paytm · BHIM & more
                </p>
              </div>
              <div style={{ marginLeft: "auto" }}>
                <div
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    background: "var(--primary)",
                    border: "3px solid #FAF9F7",
                    boxShadow: "0 0 0 2px var(--primary)",
                  }}
                />
              </div>
            </div>

            <button
              onClick={handleProceed}
              disabled={paying}
              onMouseEnter={(e) => !paying && (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => !paying && (e.currentTarget.style.transform = "scale(1.02)")}
              style={{
                width: "100%",
                height: "56px",
                background: paying ? "#B8A882" : "var(--text)",
                color: "#FAF9F7",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "16px",
                letterSpacing: "0.02em",
                border: "none",
                borderRadius: "10px",
                cursor: paying ? "not-allowed" : "pointer",
                transition: "transform 0.15s ease",
                boxShadow: "0 8px 24px -8px rgba(26,26,26,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              {paying ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ animation: "spin 1s linear infinite" }}>
                    <circle cx="12" cy="12" r="9" stroke="rgba(250,249,247,0.3)" strokeWidth="2.5" fill="none" />
                    <path d="M12 3a9 9 0 019 9" stroke="#FAF9F7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  Pay via UPI — ₹{orderTotal.toLocaleString("en-IN")}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="#FAF9F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </>
              )}
            </button>

            <p style={{ textAlign: "center", fontSize: "12px", color: "var(--muted)", marginTop: "14px", lineHeight: 1.5 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }}>
                <rect x="3" y="11" width="18" height="11" rx="2" stroke="#B8A882" strokeWidth="1.5" fill="none" />
                <path d="M7 11V7a5 5 0 0110 0v4" stroke="#B8A882" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              256-bit SSL encryption · Your data is always safe
            </p>
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <div
          className="reveal"
          style={{ position: "sticky", top: "88px" }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "32px",
              boxShadow: "0 8px 40px -12px rgba(198,150,60,0.18)",
              border: "1px solid #F0EBE2",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.1rem",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: "var(--text)",
                marginBottom: "24px",
                paddingBottom: "16px",
                borderBottom: "1px solid #F0EBE2",
              }}
            >
              Order Summary
              <span
                style={{
                  float: "right",
                  background: "var(--primary)",
                  color: "#FAF9F7",
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: "999px",
                  letterSpacing: "0.05em",
                }}
              >
                {items.length} {items.length === 1 ? "ITEM" : "ITEMS"}
              </span>
            </h3>

            {/* Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
              {items.map((item: any) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "12px",
                    background: "#FAF9F7",
                    borderRadius: "10px",
                    border: "1px solid #F0EBE2",
                  }}
                >
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "8px",
                      overflow: "hidden",
                      flexShrink: 0,
                      background: "#F5F4F2",
                    }}
                  >
                    <img
                      src={item.image || item.img}
                      alt={item.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--text)",
                        margin: 0,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item.name}
                    </p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)", margin: "4px 0 0" }}>
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "var(--text)",
                        margin: 0,
                      }}
                    >
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", color: "var(--muted)", margin: "2px 0 0" }}>
                      ₹{item.price.toLocaleString("en-IN")} each
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                paddingTop: "16px",
                borderTop: "1px solid #F0EBE2",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--muted)" }}>
                  Subtotal
                </span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--muted)" }}>
                  Shipping
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: shipping === 0 ? "#2D7D46" : "var(--text)",
                  }}
                >
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>
              {shipping === 0 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 12px",
                    background: "#F0FAF4",
                    borderRadius: "8px",
                    border: "1px solid #C3E9D0",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="#2D7D46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#2D7D46", fontWeight: 500 }}>
                    You qualify for free shipping!
                  </span>
                </div>
              )}
              {shipping > 0 && (
                <div
                  style={{
                    padding: "8px 12px",
                    background: "#FDF8F0",
                    borderRadius: "8px",
                    border: "1px solid #F0E8D0",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--primary)", fontWeight: 500 }}>
                    Add ₹{(500 - subtotal).toLocaleString("en-IN")} more for free shipping
                  </span>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "14px",
                  borderTop: "1px solid #F0EBE2",
                  marginTop: "4px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--text)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  ₹{orderTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Trust Signals */}
            <div
              style={{
                marginTop: "24px",
                paddingTop: "20px",
                borderTop: "1px solid #F0EBE2",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {[
                { icon: "🇮🇳", text: "Shipped from India · 3–7 business days" },
                { icon: "🔄", text: "7-day hassle-free returns" },
                { icon: "🔒", text: "Secure checkout · Your data is safe" },
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "16px" }}>{t.icon}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)", lineHeight: 1.4 }}>
                    {t.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Shopping */}
          <button
            onClick={() => router.push("/shop")}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            style={{
              width: "100%",
              marginTop: "16px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--muted)",
              textDecoration: "underline",
              textDecorationColor: "#D4D4D4",
              padding: "8px",
              transition: "color 0.2s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Continue shopping
          </button>
        </div>
      </div>

      {/* Payment Overlay */}
      {payData && !paid && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(26,26,26,0.75)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            style={{
              background: "#FAF9F7",
              borderRadius: "20px",
              padding: "32px 28px",
              maxWidth: "420px",
              width: "100%",
              boxShadow: "0 32px 80px -16px rgba(26,26,26,0.5)",
              position: "relative",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img src="/logo.png" alt="Earshopes" style={{ height: "28px", objectFit: "contain" }} />
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Earshopes
                </span>
              </div>
              <button
                onClick={() => { setPayData(null); setPaying(false); setPaymentLaunched(false); }}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#F0EBE2",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Amount */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Amount to Pay
              </p>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2rem, 6vw, 2.8rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "var(--primary)",
                  margin: 0,
                }}
              >
                ₹{payData.amount?.toLocaleString("en-IN")}
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)", marginTop: "4px" }}>
                Order #{payData.orderId?.slice(-8)?.toUpperCase()}
              </p>
            </div>

            {isMobile ? (
              /* Mobile: deeplink button */
              <div>
                {!paymentLaunched ? (
                  <>
                    <button
                      onClick={payNow}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      style={{
                        width: "100%",
                        height: "56px",
                        background: "var(--text)",
                        color: "#FAF9F7",
                        fontFamily: "var(--font-body)",
                        fontWeight: 700,
                        fontSize: "16px",
                        border: "none",
                        borderRadius: "10px",
                        cursor: "pointer",
                        transition: "transform 0.15s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        boxShadow: "0 8px 24px -8px rgba(26,26,26,0.4)",
                        marginBottom: "10px",
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="6" width="18" height="13" rx="2" stroke="#FAF9F7" strokeWidth="1.5" fill="none" />
                        <path d="M3 10h18" stroke="#FAF9F7" strokeWidth="1.5" />
                        <circle cx="7" cy="14" r="1" fill="#FAF9F7" />
                      </svg>
                      Pay ₹{payData.amount?.toLocaleString("en-IN")} Now
                    </button>
                    <p style={{ textAlign: "center", fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)", marginBottom: "24px" }}>
                      Opens Google Pay · PhonePe · Paytm
                    </p>
                  </>
                ) : (
                  <div
                    style={{
                      padding: "14px 20px",
                      background: "#F0FAF4",
                      borderRadius: "10px",
                      border: "1px solid #C3E9D0",
                      textAlign: "center",
                      marginBottom: "20px",
                    }}
                  >
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#2D7D46", fontWeight: 600, margin: 0 }}>
                      Payment app opened — confirm below once paid
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* Desktop: QR code */
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "12px",
                    background: "#FFFFFF",
                    borderRadius: "12px",
                    border: "1px solid #F0EBE2",
                    boxShadow: "0 4px 16px -4px rgba(198,150,60,0.15)",
                    marginBottom: "10px",
                  }}
                >
                  {payData.qrBase64 ? (
                    <img
                      src={`data:image/png;base64,${payData.qrBase64}`}
                      width={200}
                      height={200}
                      alt="UPI QR Code"
                      style={{ display: "block", borderRadius: "6px" }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 200,
                        height: 200,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#FAF9F7",
                        borderRadius: "6px",
                      }}
                    >
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="3" width="7" height="7" rx="1" stroke="#D4D4D4" strokeWidth="1.5" fill="none" />
                        <rect x="14" y="3" width="7" height="7" rx="1" stroke="#D4D4D4" strokeWidth="1.5" fill="none" />
                        <rect x="3" y="14" width="7" height="7" rx="1" stroke="#D4D4D4" strokeWidth="1.5" fill="none" />
                        <rect x="5" y="5" width="3" height="3" fill="#D4D4D4" rx="0.5" />
                        <rect x="16" y="5" width="3" height="3" fill="#D4D4D4" rx="0.5" />
                        <rect x="5" y="16" width="3" height="3" fill="#D4D4D4" rx="0.5" />
                        <path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3" stroke="#D4D4D4" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                  )}
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--muted)" }}>
                  Scan with any UPI app to pay
                </p>
              </div>
            )}

            {/* Confirm Section */}
            <div
              style={{
                borderTop: "1px solid #F0EBE2",
                paddingTop: "20px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--text)",
                  marginBottom: "10px",
                  textAlign: "center",
                }}
              >
                After payment, confirm your order
              </p>
              <input
                type="text"
                placeholder="UPI Transaction ID (optional)"
                value={upiTxnId}
                onChange={(e) => setUpiTxnId(e.target.value)}
                style={{
                  width: "100%",
                  height: "48px",
                  padding: "0 14px",
                  fontSize: "14px",
                  fontFamily: "var(--font-body)",
                  color: "var(--text)",
                  background: "#FFFFFF",
                  border: "1.5px solid #E8E4DE",
                  borderRadius: "8px",
                  outline: "none",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                onBlur={(e) => (e.target.style.borderColor = "#E8E4DE")}
              />
              <button
                onClick={handleConfirm}
                disabled={confirming}
                onMouseEnter={(e) => !confirming && (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => !confirming && (e.currentTarget.style.transform = "scale(1.02)")}
                style={{
                  width: "100%",
                  height: "52px",
                  background: confirming ? "#B8A882" : "var(--primary)",
                  color: "#FAF9F7",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "15px",
                  letterSpacing: "0.01em",
                  border: "none",
                  borderRadius: "10px",
                  cursor: confirming ? "not-allowed" : "pointer",
                  transition: "transform 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: "0 6px 20px -6px rgba(198,150,60,0.5)",
                }}
              >
                {confirming ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ animation: "spin 1s linear infinite" }}>
                      <circle cx="12" cy="12" r="9" stroke="rgba(250,249,247,0.3)" strokeWidth="2.5" fill="none" />
                      <path d="M12 3a9 9 0 019 9" stroke="#FAF9F7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    </svg>
                    Confirming...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="#FAF9F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    I've Paid — Confirm Order
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Overlay */}
      {paid && payData && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(26,26,26,0.8)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            style={{
              background: "#FAF9F7",
              borderRadius: "24px",
              padding: "48px 36px",
              maxWidth: "420px",
              width: "100%",
              textAlign: "center",
              boxShadow: "0 40px 100px -20px rgba(26,26,26,0.6)",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "#F0FAF4",
                border: "3px solid #C3E9D0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="#2D7D46" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 5vw, 2.4rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
                marginBottom: "8px",
              }}
            >
              Order Confirmed!
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--primary)",
                marginBottom: "6px",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              Order #{payData.orderId?.slice(-8)?.toUpperCase()}
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--muted)", lineHeight: 1.6, marginBottom: "32px" }}>
              We'll ship your order soon. A confirmation has been sent to {email || "your email"}.
            </p>
            <div
              style={{
                padding: "16px 20px",
                background: "#FDF8F0",
                borderRadius: "10px",
                border: "1px solid #F0E8D0",
                marginBottom: "28px",
                textAlign: "left",
              }}
            >
              <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "var(--muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
                Delivering to
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--text)", fontWeight: 600, margin: 0 }}>
                {name}
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--muted)", margin: "2px 0 0", lineHeight: 1.4 }}>
                {address}, {city}, {state} — {pin}
              </p>
            </div>
            <button
              onClick={() => router.push("/")}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{
                width: "100%",
                height: "52px",
                background: "var(--text)",
                color: "#FAF9F7",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "15px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                transition: "transform 0.15s ease",
                boxShadow: "0 8px 24px -8px rgba(26,26,26,0.4)",
              }}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* Spin keyframe (injected as a style tag — ONLY non-component CSS) */}
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@media(max-width:768px){.checkout-grid{grid-template-columns:1fr!important;padding:0 20px 64px!important;}.order-summary-sticky{position:static!important;}}`}</style>
    </div>
  );
}