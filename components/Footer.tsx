"use client";

import Link from "next/link";
import { useState } from "react";
import { href } from "@/lib/links";

const L = (label: string, path: string) => ({ label, href: href(path) });

export default function Footer() {
  const [hov, setHov] = useState(false);

  const ig = "https://www.instagram.com/thecrescentbuilders/";
  const fb = "https://www.facebook.com/thecrescentbuilders";
  const yt = "https://www.youtube.com/@TheCrescentBuilders";
  const x = "https://x.com/";
  const tt = "https://www.tiktok.com/";

  const cs = [
    L("Warranty", "Warranty.html"),
    L("Offers", "index.html"),
    L("Refer a Friend", "index.html"),
  ];
  const services = [
    L("Roofing", "Roofing.html"),
    L("Windows", "Windows.html"),
    L("Siding", "Siding.html"),
    L("Gutters", "Gutters.html"),
    L("Doors", "Doors.html"),
  ];
  const pricing = [
    L("Roof Cost Calculator", "Calculator.html"),
    L("Siding Cost Calculator", "Calculator.html"),
    L("Window Cost Calculator", "Calculator.html"),
    L("Roof Financing", "Financing.html"),
    L("Siding Financing", "Financing.html"),
    L("Window Financing", "Financing.html"),
  ];
  const about = [
    L("Service Areas", "ServiceAreas.html"),
    {
      label: "Reviews",
      href: "https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX",
    },
    L("Blog", "Blog.html"),
    L("Privacy Policy", "PrivacyPolicy.html"),
  ];

  return (
    <footer
      style={{
        fontFamily: "Montserrat, system-ui, sans-serif",
        background: "#ffffff",
        color: "#2b2b2b",
        borderTop: "4px solid #b49609",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "64px 24px 40px",
          display: "flex",
          flexWrap: "wrap",
          gap: 48,
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            flex: "0 0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 22,
          }}
        >
          <Link href="/" aria-label="The Crescent Builders home">
            <img
              src="/assets/e5f350e28c5ead81a946b2ddd5a08859.png"
              alt="The Crescent Builders"
              style={{ height: 110, width: "auto", display: "block" }}
            />
          </Link>
          <Link
            href={href("Estimate.html")}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            onFocus={() => setHov(true)}
            onBlur={() => setHov(false)}
            style={{
              background: hov ? "#8a7a12" : "#b49609",
              transition: "background .15s",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 800,
              padding: "18px 40px",
              borderRadius: 6,
              fontSize: 17,
            }}
          >
            Get A FREE Quote
          </Link>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a
              className="soc"
              href={ig}
              target="_blank"
              rel="noopener"
              aria-label="The Crescent Builders on Instagram"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#b49609",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="#ffffff" stroke="none" />
              </svg>
            </a>
            <a
              className="soc"
              href={fb}
              target="_blank"
              rel="noopener"
              aria-label="The Crescent Builders on Facebook"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#b49609",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                <path d="M14 8h3V4h-3c-2.8 0-4.5 1.9-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.4-.8.9-.8z" />
              </svg>
            </a>
            <a
              className="soc"
              href={yt.startsWith("http") ? yt : "https://" + yt}
              target="_blank"
              rel="noopener"
              aria-label="The Crescent Builders on YouTube"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#b49609",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#ffffff"
                  d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8z"
                />
                <path fill="#b49609" d="M10 15V9l5.2 3z" />
              </svg>
            </a>
            <a
              className="soc"
              href={x}
              target="_blank"
              rel="noopener"
              aria-label="The Crescent Builders on X"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#b49609",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
              </svg>
            </a>
            <a
              className="soc"
              href={tt}
              target="_blank"
              rel="noopener"
              aria-label="The Crescent Builders on TikTok"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#b49609",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "6px 8px",
              fontSize: 14,
            }}
          >
            <svg
              width="16"
              height="20"
              viewBox="0 0 24 30"
              aria-hidden="true"
              style={{ flex: "0 0 auto" }}
            >
              <path
                d="M12 0C5.4 0 0 5.2 0 11.6 0 20.3 12 30 12 30s12-9.7 12-18.4C24 5.2 18.6 0 12 0z"
                fill="#b49609"
              />
              <circle cx="12" cy="11.5" r="4.5" fill="#ffffff" />
            </svg>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1737+Stebbins+Dr+%23230A+Houston+TX+77043"
              target="_blank"
              rel="noopener"
              style={{ color: "#3a3a3a", textDecoration: "none", whiteSpace: "nowrap" }}
            >
              1737 Stebbins Dr #230A, Houston, TX 77043
            </a>
            <span aria-hidden="true" style={{ color: "#cfc9b3" }}>
              |
            </span>
            <a
              href="tel:+18327321212"
              style={{ color: "#8c7406", fontWeight: 700, textDecoration: "none" }}
            >
              832-732-1212
            </a>
          </div>
        </div>
        <div
          style={{
            flex: "1 1 640px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 32,
            paddingTop: 8,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <b style={{ fontSize: 18, color: "#2b2b2b" }}>Customer Service</b>
            {cs.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                style={{
                  color: "#3a3a3a",
                  textDecoration: "none",
                  fontSize: 15,
                  letterSpacing: ".02em",
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {services.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                style={{
                  color: "#2b2b2b",
                  textDecoration: "none",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <b style={{ fontSize: 18, color: "#2b2b2b" }}>Pricing &amp; Financing</b>
            {pricing.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                style={{
                  color: "#3a3a3a",
                  textDecoration: "none",
                  fontSize: 15,
                  letterSpacing: ".02em",
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <b style={{ fontSize: 18, color: "#2b2b2b", lineHeight: 1.3 }}>
              About
              <br />
              The Crescent Builders
            </b>
            {about.map((l) =>
              l.href.startsWith("http") ? (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  style={{
                    color: "#3a3a3a",
                    textDecoration: "none",
                    fontSize: 15,
                    letterSpacing: ".02em",
                  }}
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.label}
                  href={l.href}
                  style={{
                    color: "#3a3a3a",
                    textDecoration: "none",
                    fontSize: 15,
                    letterSpacing: ".02em",
                  }}
                >
                  {l.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid #e6e3d6" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "18px 24px",
            fontSize: 13,
            color: "#5c5c5c",
          }}
        >
          <span>© 2026 The Crescent Builders. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
