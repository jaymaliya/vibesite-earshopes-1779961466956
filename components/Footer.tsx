"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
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
  }

  return (
    <footer
      aria-label="Site footer"
      style={{
        backgroundColor: "#FAF9F7",
        borderTop: "1px solid #D4D4D4",
        fontFamily: "Plus Jakarta Sans, sans-serif",
        color: "#1A1A1A",
      }}
    >
      {/* Main footer grid */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "80px 24px 48px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "48px",
        }}
      >
        {/* Brand column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <img
            src="/logo.png"
            alt="Earshopes logo"
            style={{
              height: "32px",
              objectFit: "contain",
              opacity: 0.85,
              display: "block",
            }}
          />
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.7",
              color: "#B8A882",
              maxWidth: "240px",
              margin: 0,
            }}
          >
            We sell sound. Precision-crafted audio accessories, delivered across India.
          </p>

          {/* Social icons */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "8px",
            }}
          >
            <SocialLink
              href="https://instagram.com"
              label="Earshopes on Instagram"
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              }
            />
            <SocialLink
              href="https://twitter.com"
              label="Earshopes on Twitter"
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              }
            />
            <SocialLink
              href="https://wa.me/917000000000"
              label="Earshopes on WhatsApp"
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Quick Links */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <h3
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "14px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#B8A882",
              margin: "0 0 8px 0",
            }}
          >
            Navigate
          </h3>
          <FooterNavButton
            label="Home"
            onClick={() => router.push("/")}
          />
          <FooterNavButton
            label="Shop"
            onClick={() => router.push("/shop")}
          />
          <FooterNavButton
            label="Our Story"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          />
          <FooterNavButton
            label="Design"
            onClick={() =>
              document
                .getElementById("design")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          />
          <FooterNavButton
            label="Support"
            onClick={() =>
              document
                .getElementById("support")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          />
        </div>

        {/* Contact */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <h3
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "14px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#B8A882",
              margin: "0 0 8px 0",
            }}
          >
            Contact Us
          </h3>
          <p
            style={{
              fontSize: "14px",
              color: "#B8A882",
              margin: "0 0 4px 0",
              lineHeight: "1.6",
            }}
          >
            Questions? Reach us directly:
          </p>
          <a
            href="mailto:maliyajay77@gmail.com"
            style={{
              fontSize: "15px",
              color: "#C6963C",
              fontWeight: 600,
              textDecoration: "none",
              wordBreak: "break-all",
              transition: "opacity 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.7")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
            }
            aria-label="Send email to Earshopes support"
          >
            maliyajay77@gmail.com
          </a>
          <div
            style={{
              marginTop: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                color: "#B8A882",
              }}
            >
              Free shipping on orders above ₹499
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#B8A882",
              }}
            >
              UPI &amp; all major payments accepted
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#B8A882",
              }}
            >
              Made in India
            </span>
          </div>
        </div>

        {/* Newsletter */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <h3
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "14px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#B8A882",
              margin: "0 0 8px 0",
            }}
          >
            Stay in the Loop
          </h3>
          <p
            style={{
              fontSize: "14px",
              color: "#B8A882",
              margin: 0,
              lineHeight: "1.6",
            }}
          >
            New drops, exclusive deals, and sound stories — straight to your inbox.
          </p>

          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              style={{
                padding: "16px",
                borderRadius: "12px",
                backgroundColor: "rgba(198,150,60,0.10)",
                border: "1px solid rgba(198,150,60,0.30)",
                color: "#A67C28",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Thanks! We&apos;ll be in touch.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
              aria-label="Newsletter subscription"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                aria-label="Your email address"
                style={{
                  padding: "12px 16px",
                  borderRadius: "12px",
                  border: "1.5px solid #D4D4D4",
                  backgroundColor: "#FAF9F7",
                  fontSize: "14px",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  color: "#1A1A1A",
                  outline: "none",
                  transition: "border-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  width: "100%",
                  boxSizing: "border-box",
                }}
                onFocus={(e) =>
                  ((e.currentTarget as HTMLInputElement).style.borderColor =
                    "#C6963C")
                }
                onBlur={(e) =>
                  ((e.currentTarget as HTMLInputElement).style.borderColor =
                    "#D4D4D4")
                }
              />
              <button
                type="submit"
                disabled={status === "loading"}
                aria-label="Subscribe to newsletter"
                style={{
                  padding: "12px 24px",
                  borderRadius: "12px",
                  border: "none",
                  backgroundColor:
                    status === "loading" ? "#B8A882" : "#C6963C",
                  color: "#FAF9F7",
                  fontSize: "14px",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontWeight: 600,
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                  transition:
                    "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                  outline: "none",
                  width: "100%",
                }}
                onMouseEnter={(e) => {
                  if (status !== "loading")
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.02)";
                }}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(1)")
                }
                onMouseDown={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(0.98)")
                }
                onMouseUp={(e) => {
                  if (status !== "loading")
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.02)";
                }}
                onFocus={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.outline =
                    "2px solid #A67C28")
                }
                onBlur={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.outline = "none")
                }
              >
                {status === "loading" ? "Subscribing…" : "Subscribe"}
              </button>
              {status === "error" && (
                <p
                  role="alert"
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: "#8b3a2f",
                  }}
                >
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid #D4D4D4",
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#B8A882",
          }}
        >
          &copy; {new Date().getFullYear()} Earshopes. All rights reserved.
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#B8A882",
          }}
        >
          Designed &amp; shipped from India
        </p>
      </div>
    </footer>
  );
}

function FooterNavButton({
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
        textAlign: "left",
        padding: "4px 0",
        fontSize: "15px",
        fontFamily: "Plus Jakarta Sans, sans-serif",
        fontWeight: 500,
        color: hovered ? "#C6963C" : "#1A1A1A",
        cursor: "pointer",
        outline: "none",
        transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {label}
    </button>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "40px",
        height: "40px",
        borderRadius: "9999px",
        backgroundColor: hovered ? "rgba(198,150,60,0.12)" : "rgba(212,212,212,0.30)",
        color: hovered ? "#C6963C" : "#1A1A1A",
        transition:
          "background-color 0.25s cubic-bezier(0.4,0,0.2,1), color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        outline: "none",
        textDecoration: "none",
      }}
    >
      {icon}
    </a>
  );
}