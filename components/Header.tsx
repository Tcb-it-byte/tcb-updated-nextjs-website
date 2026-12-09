"use client";

import Link from "next/link";
import { useState } from "react";
import { href } from "@/lib/links";

const BRAND = "#b49609";
const INK = "#2b2b2b";

const MENUS = [
  {
    id: "other",
    label: "Other Services",
    items: [
      { label: "Gutters", href: href("Gutters.html") },
      { label: "Doors", href: href("Doors.html") },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    items: [
      { label: "Roof Cost Calculator", href: href("Calculator.html") },
      { label: "Siding Cost Calculator", href: href("Calculator.html") },
      { label: "Window Cost Calculator", href: href("Calculator.html") },
      { label: "Financing", href: href("Financing.html") },
    ],
  },
  {
    id: "about",
    label: "About",
    items: [
      { label: "Our Company", href: href("index.html") },
      { label: "Service Areas", href: href("ServiceAreas.html") },
      { label: "Warranty", href: href("Warranty.html") },
      { label: "Certifications", href: href("Licensing.html") },
      { label: "Blog", href: href("Blog.html") },
    ],
  },
];

const LINKS = [
  { label: "Roofing", href: href("Roofing.html") },
  { label: "Siding", href: href("Siding.html") },
  { label: "Windows", href: href("Windows.html") },
];

type HeaderProps = {
  showTab?: boolean;
  tabLabel?: string;
  tabHref?: string;
  location?: string;
};

export default function Header({
  showTab = false,
  tabLabel = "INSTANT ROOF ESTIMATE",
  tabHref = href("Calculator.html"),
  location = "Greater Houston",
}: HeaderProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileAcc, setMobileAcc] = useState<string | null>(null);

  const linkColor = (key: string) => (hov === key ? BRAND : INK);
  const btnBg = (key: string) => (hov === key ? "#8a7a12" : BRAND);

  return (
    <>
      <header
        style={{
          fontFamily: "Montserrat, system-ui, sans-serif",
          color: "#2b2b2b",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ background: "#262626", color: "#e6e6e6", fontSize: 13 }}>
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "0 24px",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "stretch",
              gap: 32,
              flexWrap: "wrap",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            <a
              href="https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX"
              target="_blank"
              rel="noopener"
              style={{
                color: "#e6e6e6",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                padding: "11px 0",
              }}
            >
              Reviews
            </a>
            <Link
              href={href("Gallery.html")}
              style={{
                color: "#e6e6e6",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                padding: "11px 0",
              }}
            >
              Gallery
            </Link>
            <Link
              href={href("CustomerService.html")}
              style={{
                color: "#e6e6e6",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                padding: "11px 0",
              }}
            >
              Customer Service
            </Link>
            <a
              href="tel:+18327321212"
              onMouseEnter={() => setHov("btn:phone")}
              onMouseLeave={() => setHov(null)}
              onFocus={() => setHov("btn:phone")}
              onBlur={() => setHov(null)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: btnBg("btn:phone"),
                transition: "background .15s",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: 600,
                letterSpacing: ".02em",
                padding: "0 26px",
                minWidth: 150,
                justifyContent: "center",
                borderRadius: 0,
                fontSize: 15,
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
              832-732-1212
            </a>
          </div>
        </div>
        <div style={{ background: "#ffffff", borderBottom: "1px solid #e6e3d6" }}>
          <nav
            aria-label="Main"
            className={menuOpen ? "cb-menu-open" : undefined}
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "12px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <Link href="/" aria-label="Crescent Builders home">
              <img
                src="/assets/e5f350e28c5ead81a946b2ddd5a08859.png"
                alt="The Crescent Builders"
                style={{ height: 62, width: "auto", display: "block" }}
              />
            </Link>
            <button
              id="cb-mobile-toggle"
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <>
                  ✕ <span style={{ fontSize: 13, fontWeight: 600 }}>CLOSE</span>
                </>
              ) : (
                <>
                  ☰ <span style={{ fontSize: 13, fontWeight: 600 }}>MENU</span>
                </>
              )}
            </button>
            <div
              style={{
                flex: "1 1 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
                gap: 4,
                flexWrap: "wrap",
                fontWeight: 600,
                fontSize: 16,
                marginLeft: 40,
              }}
            >
              {LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onMouseEnter={() => setHov("nav:" + l.label)}
                  onMouseLeave={() => setHov(null)}
                  onFocus={() => setHov("nav:" + l.label)}
                  onBlur={() => setHov(null)}
                  style={{
                    color: linkColor("nav:" + l.label),
                    textDecoration: "none",
                    padding: "12px 14px",
                    transition: "color .15s",
                  }}
                >
                  {l.label}
                </Link>
              ))}
              {MENUS.map((m) => (
                <div
                  key={m.id}
                  onMouseEnter={() => setOpen(m.id)}
                  onMouseLeave={() => setOpen(null)}
                  style={{ position: "relative" }}
                >
                  <button
                    type="button"
                    className="cb-desktop-only-btn"
                    onClick={() => setOpen(open === m.id ? null : m.id)}
                    aria-expanded={open === m.id}
                    style={{
                      background: "none",
                      border: 0,
                      font: "inherit",
                      color: open === m.id ? BRAND : INK,
                      padding: "12px 14px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      transition: "color .15s",
                    }}
                  >
                    {m.label}
                    <span style={{ fontSize: 10, color: "#b49609" }}>▼</span>
                  </button>
                  {open === m.id && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        minWidth: 230,
                        background: "#ffffff",
                        borderRadius: 6,
                        boxShadow: "0 12px 32px rgba(0,0,0,.16)",
                        padding: "10px 0",
                        display: "flex",
                        flexDirection: "column",
                        zIndex: 60,
                      }}
                    >
                      {m.items.map((it) => (
                        <Link
                          key={it.label}
                          href={it.href}
                          onMouseEnter={() => setHov(m.id + ":" + it.label)}
                          onMouseLeave={() => setHov(null)}
                          style={{
                            color: linkColor(m.id + ":" + it.label),
                            textDecoration: "none",
                            padding: "10px 20px",
                            fontWeight: 500,
                            transition: "color .15s",
                          }}
                        >
                          {it.label}
                        </Link>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    className="cb-mobile-acc-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileAcc(mobileAcc === m.id ? null : m.id);
                    }}
                    style={{
                      width: "100%",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span>{m.label}</span>
                    <span
                      className="cb-acc-arrow"
                      style={{
                        fontSize: 10,
                        color: "#b49609",
                        transition: "transform .2s",
                        transform: mobileAcc === m.id ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      ▼
                    </span>
                  </button>
                  <div
                    className={
                      "cb-mobile-acc-panel" + (mobileAcc === m.id ? " cb-open" : "")
                    }
                  >
                    {m.items.map((it) => (
                      <Link
                        key={it.label}
                        href={it.href}
                        style={{
                          display: "block",
                          color: "#2b2b2b",
                          textDecoration: "none",
                          padding: "10px 20px",
                          fontWeight: 500,
                        }}
                      >
                        {it.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={href("Estimate.html")}
              onMouseEnter={() => setHov("btn:quote")}
              onMouseLeave={() => setHov(null)}
              onFocus={() => setHov("btn:quote")}
              onBlur={() => setHov(null)}
              style={{
                flex: "0 0 auto",
                background: btnBg("btn:quote"),
                transition: "background .15s",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: 800,
                padding: "20px 0",
                minWidth: 210,
                textAlign: "center",
                borderRadius: 6,
                letterSpacing: ".03em",
                fontSize: 18,
              }}
            >
              FREE Quote
            </Link>
          </nav>
        </div>
        <div
          style={{
            background: "#f7f5ee",
            borderBottom: "1px solid #e6e3d6",
            fontSize: 14,
          }}
        >
          <div
            style={{
              maxWidth: 1240,
              margin: "0 auto",
              padding: "8px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b49609"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <Link
              href={href("ServiceAreas.html")}
              style={{ color: "#2b2b2b", fontWeight: 600, textDecoration: "none" }}
            >
              Serving {location}
            </Link>
            <span aria-hidden="true" style={{ color: "#b9b29a" }}>
              |
            </span>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1737+Stebbins+Dr+%23230A+Houston+TX+77043"
              style={{ color: "#2b2b2b", textDecoration: "none" }}
            >
              <b>Houston Office:</b> 1737 Stebbins Dr #230A, Houston, TX 77043
            </a>
          </div>
        </div>
        <div
          style={{
            background: "#343434",
            color: "#ffffff",
            fontSize: 14,
            textAlign: "center",
            padding: "10px 24px",
          }}
        >
          Storm damage? We offer fast inspections and help with insurance claims.{" "}
          <Link href={href("Estimate.html")} style={{ color: "#e3d26a", fontWeight: 700 }}>
            Request a storm damage inspection
          </Link>
        </div>
      </header>

      {showTab && (
        <a
          href={tabHref}
          style={{
            position: "fixed",
            right: 0,
            top: "40%",
            zIndex: 70,
            background: "#b49609",
            color: "#ffffff",
            textDecoration: "none",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            padding: "18px 12px",
            fontFamily: "Montserrat, sans-serif",
            fontSize: 15,
            letterSpacing: ".1em",
            borderRadius: "0 6px 6px 0",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            style={{ transform: "rotate(90deg)" }}
          >
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2" />
          </svg>
          {tabLabel}
        </a>
      )}

      <div
        style={{
          position: "fixed",
          right: 24,
          bottom: 24,
          zIndex: 70,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 12,
          fontFamily: "Montserrat, system-ui, sans-serif",
        }}
      >
        <a
          className="wa"
          href="https://wa.me/18327321212?text=Hi%20Crescent%20Builders%2C%20I%27d%20like%20a%20free%20estimate."
          target="_blank"
          rel="noopener"
          aria-label="Chat with us on WhatsApp"
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: "#b49609",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(0,0,0,.25)",
            textDecoration: "none",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </>
  );
}
