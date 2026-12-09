"use client";

import Link from "next/link";
import { useState } from "react";
import { href, asset } from "@/lib/links";

export default function HomePage() {
  const [i] = useState(0);
  const googleRating = 4.9;
  const googleUrl =
    "https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX";

  const reviews = [1, 2, 3, 4, 5, 6].map((n) => ({
    name: "[Customer Name " + n + "]",
    text: "[Real Google review from a Crescent Builders customer — pulled from your Google Business Profile.]",
  }));
  const per = 3;
  const pages = Math.ceil(reviews.length / per);
  const shown = reviews.slice(i * per, i * per + per);

  const proof = [
    {
      big: "300+",
      small: "Completed Projects",
      icon: asset("./assets/ded7473930cdf93834e00dd87335a6a0.png"),
      href: href("Gallery.html"),
      target: "_self",
      aria: "View our project gallery",
    },
    {
      big: "4.9 ★",
      small: "200+ Google Reviews",
      icon: asset("./assets/25eddfac849015bff4066f26d8f3b1f5.png"),
      href: googleUrl,
      target: "_blank",
      aria: "Read our Google reviews",
    },
    {
      big: "50-YEAR",
      small: "Workmanship Warranty",
      icon: asset("./assets/fada4cb5dc5e9dbe79158d555a09dc4d.png"),
      href: href("Warranty.html"),
      target: "_self",
      aria: "View our 50-year warranty",
    },
    {
      big: "CERTIFIED",
      small: "Bonded & Insured",
      icon: asset("./assets/20c37188bc3b4485a43236743ffa28b7.png"),
      href: href("Licensing.html"),
      target: "_self",
      aria: "View our certifications",
    },
    {
      big: "SINCE 2025",
      small: "Serving Greater Houston",
      icon: asset("./assets/1f5a80d3f40d767e3f7ad10c3c3b883a.png"),
      href: href("ServiceAreas.html"),
      target: "_self",
      aria: "View our service areas",
    },
  ];

  const services = [
    {
      name: "Roofing",
      href: href("Roofing.html"),
      img: asset("./assets/9e98650f9c221953fa29c1a2ddb66dca.jpg"),
      span: "span 2",
      desc: "Repairs, full replacements, inspections and storm damage restoration.",
    },
    {
      name: "Siding",
      href: href("Siding.html"),
      img: asset("./assets/c73ccc1956a658edc2acac16f34e1e9d.jpg"),
      span: "span 2",
      desc: "Vinyl, fiber cement and more — boost curb appeal and protection.",
    },
    {
      name: "Windows",
      href: href("Windows.html"),
      img: asset("./assets/655c1aac3e3690f90bac249b5793ab59.jpg"),
      span: "span 2",
      desc: "Energy-efficient replacement windows, professionally installed.",
    },
    {
      name: "Gutters",
      href: href("Gutters.html"),
      img: asset("./assets/65a8c459cb7c88b46e70a176c991e83f.jpg"),
      span: "span 3",
      desc: "Seamless gutters and guards that keep water away from your home.",
    },
    {
      name: "Doors",
      href: href("Doors.html"),
      img: asset("./assets/0579ebf62cabf612a8d460d7742cb62a.jpg"),
      span: "span 3",
      desc: "Entry, patio and storm doors installed to last.",
    },
  ];

  const towns = [
    "Houston",
    "Katy",
    "Sugar Land",
    "Pearland",
    "Cypress",
    "Spring",
    "The Woodlands",
    "Tomball",
    "Missouri City",
    "Richmond",
    "Rosenberg",
    "Fulshear",
    "Humble",
    "Kingwood",
  ];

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
          minHeight: 640,
          display: "flex",
          alignItems: "center",
          background: `#2a2a2a url(${asset("./assets/8a64027d8f4f6e9adb38811f9a478b5f.jpg")}) center/cover no-repeat`,
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(12,12,12,.74)" }} />
        <div
          style={{
            position: "relative",
            maxWidth: 1240,
            width: "100%",
            margin: "0 auto",
            padding: "80px 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 22,
            color: "#ffffff",
          }}
        >
          <h1
            className="h1"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 60,
              lineHeight: 1.1,
              textTransform: "uppercase",
              maxWidth: 900,
            }}
          >
            The Contractor You and Your Family Can Trust
          </h1>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: ".12em",
              textTransform: "uppercase",
              color: "#e3d26a",
            }}
          >
            Exterior Remodeling in Greater Houston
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
            The top-rated residential and commercial exterior remodeling company in Greater
            Houston. Trust our experienced contractors for expert workmanship and outstanding
            customer service, always done right the first time.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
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
                fontSize: 16,
                textTransform: "uppercase",
                letterSpacing: ".05em",
              }}
            >
              Get An Estimate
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
          {proof.map((p) => {
            const style = {
              display: "flex" as const,
              flexDirection: "column" as const,
              alignItems: "center" as const,
              justifyContent: "center" as const,
              textAlign: "center" as const,
              gap: 6,
              padding: "22px 12px",
              border: "2px solid #b49609",
              borderRadius: 10,
              background: "#ffffff",
              textDecoration: "none",
              color: "#2b2b2b",
              boxSizing: "border-box" as const,
            };
            const inner = (
              <>
                <img src={p.icon} alt="" style={{ width: 46, height: 46, objectFit: "contain" }} />
                <b style={{ fontFamily: "Montserrat, sans-serif", fontSize: 24, color: "#343434" }}>
                  {p.big}
                </b>
                <span style={{ fontSize: 14, color: "#4a4a4a" }}>{p.small}</span>
              </>
            );
            if (p.target === "_blank") {
              return (
                <a
                  key={p.big}
                  className="tcard"
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={p.aria}
                  style={style}
                >
                  {inner}
                </a>
              );
            }
            return (
              <Link key={p.big} className="tcard" href={p.href} aria-label={p.aria} style={style}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section style={{ padding: "96px 24px", background: "#f7f5ee" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "Montserrat, sans-serif",
                fontSize: 44,
                textTransform: "uppercase",
                color: "#343434",
              }}
            >
              Our Exterior Remodeling Services
            </h2>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, maxWidth: 960, color: "#4a4a4a" }}>
              The Crescent Builders proudly provides full-service exterior remodeling to enhance
              the beauty, durability, and value of homes and businesses throughout the Greater
              Houston area. Our skilled team delivers high-quality solutions tailored to withstand
              Houston&apos;s heat, humidity and Gulf Coast storms.
            </p>
          </div>
          <div
            className="g3"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
              gap: 20,
            }}
          >
            {services.map((s) => (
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
                  alt=""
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
                    left: 28,
                    right: 28,
                    bottom: 26,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: 32,
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {s.name}
                  </span>
                  <span className="hc-txt" style={{ fontSize: 15, lineHeight: 1.5 }}>
                    {s.desc}
                  </span>
                  <span
                    className="hc-txt"
                    style={{ fontWeight: 700, color: "#e3d26a", fontSize: 15 }}
                  >
                    Explore {s.name} →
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
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" aria-hidden="true">
                <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <b style={{ fontSize: 18, letterSpacing: ".04em" }}>HOUSTON OFFICE</b>
              <span style={{ fontSize: 14, color: "#5c5c5c" }}>
                1737 Stebbins Dr #230A, Houston, TX
              </span>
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
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <b style={{ fontSize: 18, letterSpacing: ".04em" }}>SERVING GREATER HOUSTON</b>
              <span style={{ fontSize: 14, color: "#5c5c5c" }}>
                Katy, Sugar Land, Pearland, Cypress &amp; more
              </span>
            </span>
          </Link>
          <a
            className="qcard"
            href={googleUrl}
            data-live="google-rating"
            aria-label={`${googleRating.toFixed(1)} star rating on Google — read our reviews`}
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
              aria-hidden="true"
            >
              G
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ color: "#e0a800", fontSize: 20, letterSpacing: 3 }} aria-hidden="true">
                ★★★★★
              </span>
              <b style={{ fontSize: 18 }}>{googleRating.toFixed(1)} ON GOOGLE</b>
            </span>
          </a>
        </div>
      </section>

      <section style={{ padding: "48px 24px", background: "#ffffff", borderBottom: "1px solid #e6e3d6" }}>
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
          {[
            { href: "https://www.gaf.com", img: "601d7ba661396d371b304d16dd9e78ea.png", alt: "GAF" },
            {
              href: "https://www.owenscorning.com",
              img: "f431c123f0238fa5382dc20dceace406.png",
              alt: "Owens Corning",
            },
            {
              href: "https://www.bbb.org",
              img: "2f11b7c9bf4739420f8d1f853083c940.png",
              alt: "BBB Accredited Business",
            },
            {
              href: "https://www.rcat.net",
              img: "4de54e804d29cdd20b33e4262a72d36c.png",
              alt: "Roofing Contractors Association of Texas",
            },
            {
              href: href("Warranty.html"),
              img: "b4f049987f8c7d074783d8d6a74e4e82.png",
              alt: "50-Year Warranty",
              internal: true,
            },
          ].map((b) => {
            const style = {
              width: 196,
              height: 196,
              boxSizing: "border-box" as const,
              border: "1px solid #d7d2bd",
              borderRadius: 10,
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 22,
            };
            const img = (
              <img
                src={`/assets/${b.img}`}
                alt={b.alt}
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            );
            return b.internal ? (
              <Link
                key={b.alt}
                className="btn"
                href={b.href}
                aria-label={`${b.alt} — view our profile`}
                style={style}
              >
                {img}
              </Link>
            ) : (
              <a
                key={b.alt}
                className="btn"
                href={b.href}
                target="_blank"
                rel="noopener"
                aria-label={`${b.alt} — view our profile`}
                style={style}
              >
                {img}
              </a>
            );
          })}
        </div>
      </section>

      <section
        id="about"
        className="g2"
        style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", background: "#262626" }}
      >
        <div
          style={{
            padding: "96px 64px",
            display: "flex",
            flexDirection: "column",
            gap: 22,
            color: "#ffffff",
            justifyContent: "center",
          }}
        >
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d9c75a" strokeWidth="1.6" aria-hidden="true">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
            <path d="M8.5 12l2.5 2.5 4.5-5" />
          </svg>
          <h2
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 44,
              textTransform: "uppercase",
              lineHeight: 1.1,
            }}
          >
            Built On Craftsmanship. Backed For 50 Years.
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: "#d6d6d6" }}>
            Your home is your family’s biggest investment, and the roof over their heads is no place
            for shortcuts. That’s why Houston homeowners choose The Crescent Builders: a local,
            owner-led team that treats every home like our own, communicates clearly, and does the
            job right the first time.
          </p>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: "#d6d6d6" }}>
            Every project is backed by our{" "}
            <b style={{ color: "#ffffff" }}>50-year workmanship warranty</b> and installed with
            trusted GAF and Owens Corning materials — so you get peace of mind that lasts for
            decades, not just until the crew drives away.
          </p>
          <Link
            className="btn"
            href={href("Warranty.html")}
            style={{
              alignSelf: "flex-start",
              border: "2px solid #d9c75a",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 700,
              padding: "13px 26px",
              borderRadius: 4,
              textTransform: "uppercase",
              fontSize: 14,
              letterSpacing: ".05em",
            }}
          >
            Our Warranty
          </Link>
        </div>
        <div
          style={{
            minHeight: 560,
            background: "#ffffff",
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "hidden",
            paddingTop: 40,
          }}
        >
          <img
            src={asset("./assets/99aa9617bf1a11032f396e7ab0bba975.jpg")}
            alt="Wali Shiekh, Founder and CEO of The Crescent Builders"
            style={{ height: 560, width: "auto", maxWidth: "100%", objectFit: "contain", display: "block" }}
          />
          <div
            style={{
              position: "absolute",
              left: 24,
              bottom: 24,
              background: "#343434",
              color: "#ffffff",
              padding: "12px 18px",
              borderLeft: "4px solid #b49609",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <b style={{ fontSize: 16 }}>Wali Shiekh</b>
            <span style={{ fontSize: 13, color: "#e3d26a" }}>Founder &amp; CEO</span>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#b49609" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "#ffffff",
            }}
          >
            Certifications &amp; Awards
          </span>
          <div
            style={{
              display: "flex",
              gap: 32,
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {[
              ["408539dbb4a733c206b07acce29becee.png", "BBB Accredited Business"],
              ["ded5214a59df3148bc2213cf8931ca3d.png", "GAF President's Club"],
              ["396e7747b2536d96cc8f340fea7d5e21.png", "GAF Master Elite"],
              ["8d516f5131c2da4f58f67599f8711236.png", "Owens Corning Preferred Contractor"],
            ].map(([img, alt]) => (
              <div
                key={alt}
                style={{
                  width: 210,
                  height: 210,
                  boxSizing: "border-box",
                  background: "#ffffff",
                  borderRadius: 12,
                  padding: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={`/assets/${img}`}
                  alt={alt}
                  style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="g2"
        style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", background: "#f7f5ee" }}
      >
        <div
          style={{
            padding: "88px 64px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            justifyContent: "center",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 48,
              textTransform: "uppercase",
              color: "#343434",
            }}
          >
            How Much Will It Cost?
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, color: "#4a4a4a" }}>
            Use our free cost calculators to get an instant price range for your roof, siding or
            windows — then book a free, no-pressure in-home estimate.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link
              className="btn"
              href={href("Calculator.html")}
              style={{
                background: "#343434",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: 700,
                padding: "15px 28px",
                borderRadius: 4,
                textTransform: "uppercase",
                fontSize: 14,
                letterSpacing: ".05em",
              }}
            >
              Pricing &amp; Financing
            </Link>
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
                fontSize: 14,
                letterSpacing: ".05em",
              }}
            >
              Get An Estimate
            </Link>
          </div>
        </div>
        <div
          style={{
            minHeight: 440,
            background: `#2a2a2a url(${asset("./assets/175c5abfbc0ca6718c24bb41cdd87475.jpg")}) center/cover no-repeat`,
          }}
        />
      </section>

      <section style={{ padding: "96px 24px", background: "#262626", color: "#ffffff" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "Montserrat, sans-serif",
                fontSize: 44,
                textTransform: "uppercase",
              }}
            >
              What Our Customers Say
            </h2>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Link href="/" style={{ color: "#e3d26a", fontWeight: 700, marginRight: 12 }}>
                Read all Reviews
              </Link>
            </div>
          </div>
          <div
            className="g3"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 20,
            }}
          >
            {shown.map((r) => (
              <article
                key={r.name}
                style={{
                  background: "#ffffff",
                  color: "#2b2b2b",
                  borderRadius: 8,
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <span
                    style={{
                      fontFamily: "Arial, sans-serif",
                      fontWeight: 700,
                      fontSize: 20,
                      color: "#4285F4",
                    }}
                    aria-label="Google review"
                  >
                    G
                  </span>
                </div>
                <span style={{ color: "#b49609", letterSpacing: 2 }} aria-hidden="true">
                  ★★★★★
                </span>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#4a4a4a" }}>{r.text}</p>
                <Link href="/" style={{ fontWeight: 600, fontSize: 14 }}>
                  Read More
                </Link>
              </article>
            ))}
          </div>
          <span style={{ fontSize: 13, color: "#a8a8a8" }}>
            Showing {i + 1} of {pages}
          </span>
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
            letterSpacing: ".04em",
          }}
        >
          Serving Greater Houston
          <span className="pm" style={{ fontSize: 28, color: "#d9c75a", transition: "transform .2s" }}>
            +
          </span>
        </summary>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "0 24px 28px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 28px",
            fontSize: 15,
          }}
        >
          {towns.map((t) => (
            <Link key={t} href={href("City.html")} style={{ color: "#d6d6d6" }}>
              {t}
            </Link>
          ))}
        </div>
      </details>
    </div>
  );
}
