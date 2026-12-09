"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import CitySidebar from "@/components/CitySidebar";
import { CITIES, getCity, type City } from "@/lib/cities";
import {
  cityPageStyles,
  cityReplace,
  getCosts,
  getCrumbs,
  getProof,
  getSvcCards,
  getWay,
  mapSrc,
} from "@/lib/cityShared";
import { asset, href } from "@/lib/links";

function ProofStrip() {
  const proof = getProof();
  return (
    <section style={{ background: "#ffffff", padding: "36px 24px", borderBottom: "1px solid #e6e3d6" }}>
      <div
        className="tstrip"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
          gap: 16,
        }}
      >
        {proof.map((p) => (
          <Link
            key={p.aria}
            className="tcard"
            href={p.href}
            target={p.target}
            rel={p.target === "_blank" ? "noopener noreferrer" : undefined}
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
            <b style={{ fontFamily: "Montserrat, sans-serif", fontSize: 24, color: "#343434" }}>{p.big}</b>
            <span style={{ fontSize: 14, color: "#4a4a4a" }}>{p.small}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function readCitySlugFromHash(): string {
  try {
    const h = (window.location.hash || "").slice(1);
    if (h && getCity(h)) return h;
  } catch {
    /* ignore */
  }
  return "katy";
}

export default function CityHubPage() {
  const [city, setCity] = useState<City | undefined>(() => getCity("katy"));

  const syncHash = useCallback(() => {
    const slug = readCitySlugFromHash();
    setCity(getCity(slug) || getCity("katy"));
  }, []);

  useEffect(() => {
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [syncHash]);

  if (!city) return null;

  const svcCards = getSvcCards(city, true);
  const way = getWay(city);
  const costs = getCosts(city);
  const crumbs = getCrumbs(city);
  const seoPath = "/tx/" + city.slug;
  const crumbHere = `${city.name}, TX`;
  const reviewTitle = `Reviews From Happy ${city.name} Customers`;
  const nearby = CITIES.filter((x) => x.slug !== city.slug).map((x) => ({
    name: x.name,
    href: `/city/${x.slug}`,
  }));
  const sprite = asset("./assets/7d41127045ab63bf0f6b16827f7d6472.png");

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: cityPageStyles }} />
      <div
        style={{
          fontFamily: "Montserrat, system-ui, sans-serif",
          color: "#2b2b2b",
          background: "#ffffff",
        }}
      >
        <div className="cwrap">
          <CitySidebar city={city} hubCls="sbl on" activeSvc="" activeSub="" />
          <main style={{ minWidth: 0 }}>
            <section
              style={{
                position: "relative",
                background: `#2a2a2a url(${city.banner}) center/cover no-repeat`,
              }}
            >
              <div style={{ position: "absolute", inset: 0, background: "rgba(12,12,12,.7)" }} />
              <div
                style={{
                  position: "relative",
                  padding: "96px 32px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 16,
                  color: "#ffffff",
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "#e3d26a",
                  }}
                >
                  {city.name}, Texas
                </span>
                <h1
                  className="h1"
                  style={{
                    margin: 0,
                    fontSize: 50,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                  }}
                >
                  {city.name}’s Top-Rated Exterior Remodelers
                </h1>
                <p
                  style={{
                    margin: "0 auto",
                    fontSize: 18,
                    lineHeight: 1.65,
                    maxWidth: 800,
                    color: "#f2f2f2",
                    textAlign: "center",
                  }}
                >
                  The Crescent Builders helps {city.name} homeowners protect and upgrade their homes
                  with expert roofing, siding, windows, gutters and doors, built for Houston-area
                  heat, humidity and storms. Get your free estimate today!
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
                  <Link
                    className="btn"
                    href={href("Estimate.html")}
                    style={{
                      background: "#b49609",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontWeight: 700,
                      padding: "15px 30px",
                      borderRadius: 4,
                      minWidth: 170,
                      textAlign: "center",
                    }}
                  >
                    Get An Estimate
                  </Link>
                  <Link
                    className="wbtn"
                    href={href("Financing.html")}
                    style={{
                      background: "#ffffff",
                      color: "#343434",
                      textDecoration: "none",
                      fontWeight: 700,
                      padding: "15px 30px",
                      borderRadius: 4,
                      minWidth: 170,
                      textAlign: "center",
                    }}
                  >
                    Financing
                  </Link>
                </div>
              </div>
            </section>

            <div
              style={{
                background: "#f7f5ee",
                borderBottom: "1px solid #e6e3d6",
                padding: "12px 32px",
                display: "flex",
                flexWrap: "wrap",
                gap: "6px 18px",
                justifyContent: "space-between",
                fontSize: 13,
              }}
            >
              <nav
                className="crumbs"
                aria-label="Breadcrumb"
                style={{ display: "flex", flexWrap: "wrap", gap: 6, color: "#6b6b6b" }}
              >
                {crumbs.map((b) => (
                  <span key={b.label} style={{ display: "contents" }}>
                    <Link href={b.href}>{b.label}</Link>
                    <span aria-hidden>›</span>
                  </span>
                ))}
                <span style={{ color: "#343434", fontWeight: 700 }}>{crumbHere}</span>
              </nav>
              <span style={{ color: "#6b6b6b" }}>
                Live URL:{" "}
                <code style={{ color: "#343434", fontWeight: 700 }}>crescentbuilders.co{seoPath}</code>
              </span>
            </div>

            <ProofStrip />

            <section style={{ padding: "80px 32px" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    alignItems: "center",
                  }}
                >
                  <h2
                    className="h2"
                    style={{
                      margin: 0,
                      fontSize: 36,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      color: "#343434",
                    }}
                  >
                    Exterior Home Remodeling Services In {city.name}, TX
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 16,
                      lineHeight: 1.7,
                      color: "#4a4a4a",
                      maxWidth: 820,
                    }}
                  >
                    Transform your {city.name} home’s exterior with The Crescent Builders. Our
                    experienced team uses quality materials and careful installation to improve your
                    home’s protection, energy efficiency and curb appeal.
                  </p>
                </div>
                <div
                  className="g5"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                    gap: 12,
                  }}
                >
                  {svcCards.map((s) => (
                    <Link
                      key={s.slug}
                      className="tc"
                      href={s.href}
                      style={{
                        position: "relative",
                        display: "block",
                        height: 320,
                        borderRadius: 6,
                        overflow: "hidden",
                        color: "#ffffff",
                        textDecoration: "none",
                      }}
                    >
                      <img
                        src={s.img}
                        alt={`${s.name} in ${city.name}`}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.85) 100%)",
                        }}
                      />
                      <div
                        className="tc-dark"
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "rgba(10,10,10,.84)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          left: 14,
                          right: 14,
                          bottom: 22,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: 19, fontWeight: 600 }}>{s.name} →</span>
                        <span
                          className="tc-desc"
                          style={{ fontSize: 13, lineHeight: 1.55, color: "#f0f0f0" }}
                        >
                          {s.desc}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section style={{ padding: "72px 32px", background: "#262626", color: "#ffffff" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                <h2 style={{ margin: 0, fontSize: 32, fontWeight: 800, textTransform: "uppercase" }}>
                  The Crescent Builders Way
                </h2>
                <div
                  className="g2"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "26px 40px",
                  }}
                >
                  {way.map((w) => (
                    <div key={w.t} style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                      <span
                        aria-hidden
                        style={{
                          flex: "0 0 52px",
                          height: 52,
                          background: `url(${sprite}) no-repeat`,
                          backgroundSize: "208px 52px",
                          backgroundPosition: w.pos,
                        }}
                      />
                      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        <b style={{ fontSize: 17, color: "#e3d26a" }}>{w.t}</b>
                        <span style={{ fontSize: 15, lineHeight: 1.6, color: "#e0e0e0" }}>{w.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section style={{ padding: "80px 32px" }}>
              <div
                className="g2"
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 44,
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
                  <h2
                    className="h2"
                    style={{
                      margin: 0,
                      fontSize: 32,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      color: "#343434",
                    }}
                  >
                    Free Quotes For Roofing, Siding, Windows And More In {city.name}
                  </h2>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#4a4a4a" }}>
                    The Crescent Builders provides free, no-obligation quotes and flexible financing
                    for {city.name} homeowners. We’ll inspect your home, explain your options and give
                    you a clear written estimate.
                  </p>
                  <Link
                    className="btn"
                    href={href("Estimate.html")}
                    style={{
                      background: "#b49609",
                      color: "#ffffff",
                      textDecoration: "none",
                      fontWeight: 700,
                      padding: "14px 26px",
                      borderRadius: 4,
                      textTransform: "uppercase",
                      letterSpacing: ".05em",
                      fontSize: 14,
                    }}
                  >
                    Get An Estimate
                  </Link>
                </div>
                <iframe
                  title={`Map of ${city.name}, Texas service area`}
                  src={mapSrc(city)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    width: "100%",
                    height: 320,
                    border: 0,
                    borderRadius: 8,
                    display: "block",
                    background: "#e4e0d2",
                  }}
                />
              </div>
            </section>

            <section style={{ padding: "72px 32px", background: "#f7f5ee" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <h2
                  className="h2"
                  style={{
                    margin: "0 0 8px",
                    fontSize: 32,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    color: "#343434",
                  }}
                >
                  Exterior Remodeling Cost Resources
                </h2>
                {costs.map((k) => (
                  <Link
                    key={k.t}
                    className="qcard"
                    href={k.href}
                    style={{
                      display: "flex",
                      gap: 20,
                      alignItems: "center",
                      background: "#ffffff",
                      border: "1px solid #e0dbc8",
                      borderRadius: 8,
                      padding: "22px 24px",
                      textDecoration: "none",
                      color: "#2b2b2b",
                    }}
                  >
                    <img
                      src={k.icon}
                      alt=""
                      style={{ width: 64, height: 50, objectFit: "contain", flex: "0 0 auto" }}
                    />
                    <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <b style={{ fontSize: 17, color: "#343434" }}>{k.t} →</b>
                      <span style={{ fontSize: 15, lineHeight: 1.6, color: "#4a4a4a" }}>{k.d}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section style={{ padding: "80px 32px" }}>
              <div
                className="g2"
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 44,
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <h2
                    className="h2"
                    style={{
                      margin: 0,
                      fontSize: 32,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      color: "#343434",
                    }}
                  >
                    Exterior Remodeling Regulations In {city.name}
                  </h2>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#4a4a4a" }}>
                    Before starting a roofing, siding or window project in {city.name}, check your HOA
                    guidelines and local permit requirements. {city.note}
                  </p>
                  <h3 style={{ margin: "8px 0 0", fontSize: 19, fontWeight: 800, color: "#343434" }}>
                    Homeowners Associations In {city.name}
                  </h3>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 18,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      fontSize: 15,
                      color: "#4a4a4a",
                    }}
                  >
                    {city.hoas.map((h) => (
                      <li key={h}>
                        {h} – {city.name}
                      </li>
                    ))}
                  </ul>
                  <h3 style={{ margin: "8px 0 0", fontSize: 19, fontWeight: 800, color: "#343434" }}>
                    Do You Need A Permit For Exterior Remodeling In {city.name}?
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#4a4a4a" }}>
                    Permit rules depend on your city and the scope of work. When a permit is required
                    in {city.name} ({city.county}), The Crescent Builders handles the paperwork and HOA
                    submittals for you.
                  </p>
                </div>
                <img
                  src={city.banner}
                  alt={`Home in ${city.name}, TX`}
                  style={{
                    width: "100%",
                    height: 420,
                    objectFit: "cover",
                    borderRadius: 8,
                    display: "block",
                  }}
                />
              </div>
            </section>

            <section style={{ padding: "72px 32px", background: "#262626", color: "#ffffff" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  alignItems: "center",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontSize: 32,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    textAlign: "center",
                  }}
                >
                  {reviewTitle}
                </h2>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#e3d26a", fontWeight: 700 }}
                >
                  Read All Reviews
                </a>
                <div
                  className="g3"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 16,
                    width: "100%",
                  }}
                >
                  <div
                    className="elfsight-app-cb0c1266-21c7-44e5-8f4e-859ddbeea578"
                    data-elfsight-app-lazy
                  />
                </div>
              </div>
            </section>

            <details style={{ background: "#1d1d1d", color: "#ffffff" }}>
              <summary
                style={{
                  padding: "22px 32px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 17,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  borderLeft: "4px solid #b49609",
                }}
              >
                Nearby Service Areas
                <span
                  className="pm"
                  style={{ fontSize: 26, color: "#e3d26a", transition: "transform .2s" }}
                >
                  +
                </span>
              </summary>
              <div
                style={{ padding: "0 32px 26px", display: "flex", flexWrap: "wrap", gap: "10px 26px" }}
              >
                {nearby.map((t) => (
                  <Link key={t.href} href={t.href} style={{ color: "#d6d6d6" }}>
                    {t.name}, TX
                  </Link>
                ))}
              </div>
            </details>
          </main>
        </div>
      </div>
    </>
  );
}