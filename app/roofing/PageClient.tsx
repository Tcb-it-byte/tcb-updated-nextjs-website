"use client";

import Link from "next/link";
import { asset, href } from "@/lib/links";
import { roofingData as d } from "./data";

function NavLink({
  to,
  external,
  target,
  className,
  style,
  children,
  "aria-label": ariaLabel,
}: {
  to: string;
  external?: boolean;
  target?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  if (external || target === "_blank" || to.startsWith("http")) {
    return (
      <a
        className={className}
        href={to}
        target={target || "_blank"}
        rel="noopener"
        style={style}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={to} style={style} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export default function PageClient() {
  return (
    <div
      style={{
        fontFamily: "Montserrat, system-ui, sans-serif",
        color: "#2b2b2b",
        background: "#ffffff",
      }}
    >
      <section
        style={{
          position: "relative",
          background: `#2a2a2a url(${asset("./assets/aa3706c85629c42196987a8559334356.jpg")}) center/cover no-repeat`,
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(12,12,12,.74)" }} />
        <div
          style={{
            position: "relative",
            maxWidth: 1240,
            margin: "0 auto",
            padding: "110px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 20,
            color: "#ffffff",
          }}
        >
          <h1
            className="h1"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 60,
              textTransform: "uppercase",
              lineHeight: 1.05,
            }}
          >
            Greater Houston
            <br />
            Roofing Contractor
          </h1>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 22,
              color: "#d9c75a",
              textTransform: "uppercase",
              letterSpacing: ".08em",
            }}
          >
            Roofing Greater Houston Since 2025
          </span>
          <p
            style={{
              margin: "0 auto",
              fontSize: 18,
              lineHeight: 1.65,
              maxWidth: 770,
              color: "#f2f2f2",
              textAlign: "center",
            }}
          >
            A trusted Greater Houston roofing contractor since 2025. From roof repairs to full
            replacements, we protect your home from coastal winds, heavy rain and seasonal wear.
            Get your free Houston roofing estimate today!
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Link
              className="btn"
              href={href("Estimate.html")}
              style={{
                background: "#b49609",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: 700,
                padding: "16px 32px",
                borderRadius: 4,
                textTransform: "uppercase",
                letterSpacing: ".05em",
              }}
            >
              Get A Roofing Estimate
            </Link>
          </div>
        </div>
      </section>

      <section style={{ background: "#ffffff", padding: "36px 24px", borderBottom: "1px solid #e6e3d6" }}>
        <div
          className="tstrip"
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: 16,
          }}
        >
          {d.proof.map((p) => {
            const Comp = p.target === "_blank" ? "a" : Link;
            const linkProps =
              p.target === "_blank"
                ? { href: p.href, target: "_blank", rel: "noopener" }
                : { href: p.href };
            return (
              <Comp
                key={p.big}
                className="tcard"
                {...linkProps}
                aria-label={p.aria}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 6,
                  padding: "22px 12px",
                  border: "2px solid #b49609",
                  borderRadius: 10,
                  background: "#ffffff",
                  textDecoration: "none",
                  color: "#2b2b2b",
                  boxSizing: "border-box",
                }}
              >
                <img src={p.icon} alt="" style={{ width: 46, height: 46, objectFit: "contain" }} />
                <b style={{ fontFamily: "Montserrat, sans-serif", fontSize: 24, color: "#343434" }}>
                  {p.big}
                </b>
                <span style={{ fontSize: 14, color: "#4a4a4a" }}>{p.small}</span>
              </Comp>
            );
          })}
        </div>
      </section>

      <section style={{ padding: "96px 24px", background: "#f7f5ee" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 36 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 44,
              textTransform: "uppercase",
              color: "#343434",
              textAlign: "center",
            }}
          >
            Our Roofing Services
          </h2>
          <div
            className="g3"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 24,
            }}
          >
            {d.subs.map((s) => (
              <Link
                key={s.name}
                className="hc"
                href={s.href}
                style={{
                  position: "relative",
                  display: "block",
                  height: 340,
                  borderRadius: 6,
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "#ffffff",
                }}
              >
                <img
                  src={s.img}
                  alt={s.name}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  className="hc-ov"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(22,22,22,.32)",
                    transition: "background .25s",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 24,
                    right: 24,
                    bottom: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: 26,
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {s.name}
                  </span>
                  <span className="hc-txt" style={{ fontSize: 14, lineHeight: 1.5 }}>
                    {s.desc}
                  </span>
                  <span className="hc-txt" style={{ fontWeight: 700, color: "#e3d26a", fontSize: 14 }}>
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#f7f5ee", padding: "28px 24px", borderBottom: "1px solid #e6e3d6" }}>
        <div
          className="g3"
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 20,
          }}
        >
          <a
            className="qcard"
            href="https://www.google.com/maps/search/?api=1&query=1737+Stebbins+Dr+%23230A+Houston+TX+77043"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              background: "#ffffff",
              border: "1px solid #e0dbc8",
              borderRadius: 8,
              padding: "24px 26px",
              textDecoration: "none",
              color: "#2b2b2b",
              minHeight: 104,
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                flex: "0 0 54px",
                height: 54,
                borderRadius: "50%",
                background: "#b49609",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" aria-hidden>
                <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <b style={{ fontSize: 18, letterSpacing: ".04em" }}>HOUSTON OFFICE</b>
              <span style={{ fontSize: 14, color: "#5c5c5c" }}>1737 Stebbins Dr #230A, Houston, TX</span>
            </span>
          </a>
          <Link
            className="qcard"
            href={href("ServiceAreas.html")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              background: "#ffffff",
              border: "1px solid #e0dbc8",
              borderRadius: 8,
              padding: "24px 26px",
              textDecoration: "none",
              color: "#2b2b2b",
              minHeight: 104,
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                flex: "0 0 54px",
                height: 54,
                borderRadius: "50%",
                background: "#b49609",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <b style={{ fontSize: 18, letterSpacing: ".04em" }}>SERVING GREATER HOUSTON</b>
              <span style={{ fontSize: 14, color: "#5c5c5c" }}>Katy, Sugar Land, Pearland, Cypress &amp; more</span>
            </span>
          </Link>
          <a
            className="qcard"
            href={d.googleUrl}
            data-live="google-rating"
            aria-label={`${d.rating} star rating on Google — read our reviews`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              background: "#ffffff",
              border: "1px solid #e0dbc8",
              borderRadius: 8,
              padding: "24px 26px",
              textDecoration: "none",
              color: "#2b2b2b",
              minHeight: 104,
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                flex: "0 0 54px",
                height: 54,
                borderRadius: "50%",
                background: "#b49609",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Arial, sans-serif",
                fontWeight: 700,
                fontSize: 28,
                color: "#ffffff",
              }}
              aria-hidden
            >
              G
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ color: "#e0a800", fontSize: 20, letterSpacing: 3 }} aria-hidden>
                ★★★★★
              </span>
              <b style={{ fontSize: 18 }}>{d.rating} ON GOOGLE</b>
            </span>
          </a>
        </div>
      </section>

      <section style={{ padding: "48px 24px", borderBottom: "1px solid #e6e3d6" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            gap: 40,
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {d.certs.map((c) => (
            <NavLink
              key={c.alt}
              to={c.href}
              external={c.target === "_blank"}
              target={c.target}
              className="btn"
              aria-label={`${c.alt} — view our profile`}
              style={{
                width: 196,
                height: 196,
                boxSizing: "border-box",
                border: "1px solid #d7d2bd",
                borderRadius: 10,
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 22,
                textDecoration: "none",
              }}
            >
              <img src={c.src} alt={c.alt} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
            </NavLink>
          ))}
        </div>
      </section>

      <section style={{ padding: "96px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 36 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 44,
              textTransform: "uppercase",
              color: "#343434",
              textAlign: "center",
            }}
          >
            Roofing Materials
          </h2>
          <div
            className="g3"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
              gap: 24,
            }}
          >
            {d.materials.map((s) => (
              <Link
                key={s.name}
                className="hc"
                href={s.href}
                style={{
                  position: "relative",
                  display: "block",
                  height: 320,
                  borderRadius: 6,
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "#ffffff",
                  gridColumn: s.span,
                }}
              >
                <img
                  src={s.img}
                  alt={s.name}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  className="hc-ov"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(22,22,22,.32)",
                    transition: "background .25s",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 24,
                    right: 24,
                    bottom: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: 26,
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {s.name}
                  </span>
                  <span className="hc-txt" style={{ fontSize: 14, lineHeight: 1.5 }}>
                    {s.desc}
                  </span>
                  <span className="hc-txt" style={{ fontWeight: 700, color: "#e3d26a", fontSize: 14 }}>
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "88px 24px", background: "#262626" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
          <h2
            style={{
              margin: "0 0 8px",
              fontFamily: "Montserrat, sans-serif",
              fontSize: 40,
              textTransform: "uppercase",
              color: "#ffffff",
              textAlign: "center",
            }}
          >
            Manufacturers We Install
          </h2>
          {d.mfrs.map((m) => (
            <div
              key={m.title}
              style={{
                background: "#ffffff",
                borderRadius: 6,
                padding: 28,
                display: "flex",
                gap: 28,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "0 0 120px", height: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={m.src} alt={m.logo} style={{ width: 120, height: 120, objectFit: "contain", display: "block" }} />
              </div>
              <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 8 }}>
                <b style={{ fontSize: 20, color: "#343434" }}>{m.title}</b>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4a4a4a" }}>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "88px 24px", background: "#f7f5ee" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 40, textTransform: "uppercase", color: "#343434" }}>
              Recent Roofing Projects
            </h2>
            <Link href="/" style={{ fontWeight: 700 }}>
              All Roofing Projects →
            </Link>
          </div>
          <div style={{ display: "flex", gap: 20, overflowX: "auto", scrollSnapType: "x mandatory", paddingBottom: 8 }}>
            {d.projects.map((p, i) => (
              <div
                key={i}
                style={{
                  flex: "0 0 400px",
                  height: 300,
                  borderRadius: 6,
                  position: "relative",
                  overflow: "hidden",
                  scrollSnapAlign: "start",
                }}
              >
                <img
                  src={p.img}
                  alt={`${p.t} in ${p.loc}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: p.pos,
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(0,0,0,.65)",
                    color: "#ffffff",
                    padding: "10px 14px",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                    fontSize: 14,
                  }}
                >
                  <b>{p.t}</b>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e3d26a" strokeWidth="2" aria-hidden>
                      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    {p.loc} · {p.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#b49609", color: "#ffffff", padding: "72px 24px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <h2 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 38, textTransform: "uppercase" }}>
              Homeowners Trust Our Work
            </h2>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Link href="/" style={{ color: "#ffffff", fontWeight: 700, marginRight: 10 }}>
                Read all Reviews
              </Link>
            </div>
          </div>
          <div className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}>
            {d.shown.map((r, i) => (
              <article
                key={i}
                style={{
                  background: "#ffffff",
                  color: "#2b2b2b",
                  borderRadius: 8,
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <span style={{ color: "#b49609", letterSpacing: 2 }} aria-hidden>
                  ★★★★★
                </span>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>{r.text}</p>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b>{r.name}</b>
                  <Link href="/" style={{ fontWeight: 600, fontSize: 14 }}>
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#1d1d1d", color: "#ffffff", padding: "80px 24px" }}>
        <div className="g2" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 48, alignItems: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img src={asset("./assets/1164ee7b629aa338110e9392173371e9.png")} alt="50-Year Workmanship Warranty" style={{ width: 240, height: "auto" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 38, textTransform: "uppercase" }}>
              Our 50-Year Workmanship Warranty
            </h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#d6d6d6" }}>
              Every Crescent Builders roof is backed by a 50-year workmanship warranty. It covers installation defects, flashing failures, and leak repairs
            </p>
            <Link href={href("Warranty.html")} style={{ color: "#e3d26a", fontWeight: 700 }}>
              Warranty Details →
            </Link>
          </div>
        </div>
      </section>

      <section
        style={{
          position: "relative",
          padding: "96px 24px",
          textAlign: "center",
          color: "#ffffff",
          background: `#2a2a2a url(${asset("./assets/fb71d0ccfd95c12b3f825de79f061b27.jpg")}) center/cover no-repeat`,
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(18,18,18,.74)" }} />
        <div style={{ position: "relative", maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
          <h2 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 42, textTransform: "uppercase" }}>
            What Will My New Roof Cost?
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#e8e8e8" }}>
            Enter your address and see an instant price range based on your roof&apos;s real size and pitch.
          </p>
          <Link
            className="btn"
            href={href("Calculator.html")}
            style={{
              background: "#b49609",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 700,
              padding: "16px 30px",
              borderRadius: 4,
              textTransform: "uppercase",
              letterSpacing: ".05em",
            }}
          >
            Roof Cost Calculator
          </Link>
        </div>
      </section>

      <section style={{ padding: "80px 24px", textAlign: "center", background: "#ffffff" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
          <h2 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 40, textTransform: "uppercase", color: "#343434" }}>
            Roof Financing — Roofing Now, Pay Later
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#4a4a4a" }}>
            Don’t put off the roof your home needs. Easy financing options are available with affordable monthly payments, so you can protect your home now and pay over time.
          </p>
          <Link
            className="btn"
            href={href("Financing.html")}
            style={{
              background: "#b49609",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 700,
              padding: "15px 30px",
              borderRadius: 4,
              textTransform: "uppercase",
              letterSpacing: ".05em",
            }}
          >
            Roof Financing Options
          </Link>
        </div>
      </section>

      <section className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", minHeight: 340 }}>
        <div
          style={{
            minHeight: 340,
            background: `#2a2a2a url(${asset("./assets/175c5abfbc0ca6718c24bb41cdd87475.jpg")}) center/cover no-repeat`,
          }}
        />
        <div
          style={{
            background: "#343434",
            color: "#ffffff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            padding: "48px 24px",
            textAlign: "center",
          }}
        >
          <h2 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 36, textTransform: "uppercase" }}>
            Ready To Start Roofing?
          </h2>
          <Link
            className="btn"
            href={href("Estimate.html")}
            style={{
              background: "#b49609",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 700,
              padding: "15px 28px",
              borderRadius: 4,
              textTransform: "uppercase",
              letterSpacing: ".05em",
            }}
          >
            Get A Roofing Estimate
          </Link>
        </div>
        <div
          style={{
            minHeight: 340,
            background: `#2a2a2a url(${asset("./assets/aa3706c85629c42196987a8559334356.jpg")}) center/cover no-repeat`,
          }}
        />
      </section>

      <section style={{ padding: "96px 24px", background: "#f7f5ee" }}>
        <div className="g2" style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 48, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 style={{ margin: "0 0 8px", fontFamily: "Montserrat, sans-serif", fontSize: 38, textTransform: "uppercase", color: "#343434" }}>
              Roofing FAQs
            </h2>
            {d.faqs.map((f, i) => (
              <details key={i} style={{ background: "#ffffff", borderRadius: 6, border: "1px solid #e6e3d6" }}>
                <summary style={{ padding: "18px 20px", display: "flex", justifyContent: "space-between", gap: 16, fontWeight: 600, fontSize: 16 }}>
                  {f.q}
                  <span className="pm" style={{ color: "#b49609", fontSize: 24, lineHeight: 1, transition: "transform .2s" }}>
                    +
                  </span>
                </summary>
                <p style={{ margin: 0, padding: "0 20px 20px", fontSize: 15, lineHeight: 1.6, color: "#4a4a4a" }}>{f.a}</p>
              </details>
            ))}
          </div>
          <div style={{ background: "#ffffff", borderRadius: 8, borderTop: "4px solid #b49609", padding: 32, display: "flex", flexDirection: "column", gap: 14 }}>
            <h3 style={{ margin: 0, fontFamily: "Montserrat, sans-serif", fontSize: 26, textTransform: "uppercase", color: "#343434" }}>
              What To Know About Our Roofing Services
            </h3>
            {d.summary.map((s, i) => (
              <div key={i} style={{ fontSize: 15, lineHeight: 1.6 }}>
                <b>{s.k}:</b> {s.v}
              </div>
            ))}
            <Link href={href("Calculator.html")} style={{ fontWeight: 700 }}>
              Calculate your roof cost →
            </Link>
          </div>
        </div>
      </section>

      <details style={{ background: "#1d1d1d", color: "#ffffff" }}>
        <summary
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "22px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Montserrat, sans-serif",
            fontSize: 20,
            textTransform: "uppercase",
            borderLeft: "4px solid #b49609",
          }}
        >
          Roofing Contractors In Greater Houston
          <span className="pm" style={{ fontSize: 28, color: "#d9c75a", transition: "transform .2s" }}>
            +
          </span>
        </summary>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px 28px", display: "flex", flexWrap: "wrap", gap: "10px 28px" }}>
          {d.towns.map((t) => (
            <Link key={t.name} href={t.href} style={{ color: "#d6d6d6" }}>
              {t.name}
            </Link>
          ))}
        </div>
      </details>
    </div>
  );
}