"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import CitySidebar from "@/components/CitySidebar";
import { CITIES, getCity, type City } from "@/lib/cities";
import { CITY_SERVICES } from "@/lib/cityNav";
import {
  buildServiceFaqs,
  CITY_SERVICE_CONTENT,
  serviceContentImg,
} from "@/lib/cityServiceContent";
import { cityPageStyles, cityReplace, getProof, mapSrc } from "@/lib/cityShared";
import { href } from "@/lib/links";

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

function readHash(): [string, string, string] {
  try {
    const h = (window.location.hash || "").slice(1);
    const parts = h ? h.split("--") : [];
    return [parts[0] || "katy", parts[1] || "roofing", parts[2] || ""];
  } catch {
    return ["katy", "roofing", "inspections"];
  }
}

export default function CityServicePage() {
  const [hashParts, setHashParts] = useState<[string, string, string]>(["katy", "roofing", "inspections"]);

  const syncHash = useCallback(() => setHashParts(readHash()), []);

  useEffect(() => {
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [syncHash]);

  const [citySlug, svcSlug, subSlug] = hashParts;
  const city = getCity(citySlug) || getCity("katy")!;
  const svc = CITY_SERVICES.find((x) => x.slug === svcSlug) || CITY_SERVICES[0];
  const sub = svc.sub.find((x) => x.slug === subSlug) || null;
  const key = svc.slug + (sub ? "/" + sub.slug : "");
  const raw = CITY_SERVICE_CONTENT[key] || CITY_SERVICE_CONTENT[svc.slug];
  const R = (t: string) => cityReplace(t, city.name);

  const pg = useMemo(
    () => ({
      h1: R(raw.h1),
      kicker: R(raw.kicker),
      intro: R(raw.intro),
      whatH: R(raw.whatH),
      whatP: R(raw.whatP),
      listH: R(raw.listH),
      cta: raw.cta,
      img: serviceContentImg(raw.img),
      banner: city.banner,
      list: raw.list.map((l, n) => ({ n: n + 1, t: l[0], d: R(l[1]) })),
    }),
    [raw, city.banner, city.name]
  );

  const label = sub ? sub.name : svc.name;
  const cardImgs: Record<string, string> = {
    repair: serviceContentImg("./assets/fa712de2f8387c2aa0c703e84eab950d.jpg"),
    replacement: serviceContentImg("./assets/7ae8d85b216be415bc86e9a64724b220.jpg"),
    inspections: serviceContentImg("./assets/49f74e80616fbac8943aacf0b7c9de46.jpg"),
  };

  const cards = sub
    ? []
    : svc.sub.map((x) => ({
        name: x.name,
        img:
          (svc.slug === "roofing" ? cardImgs[x.slug] : undefined) ||
          serviceContentImg(
            (CITY_SERVICE_CONTENT[`${svc.slug}/${x.slug}`] || raw).img
          ),
        desc: R("Professional " + x.name.toLowerCase() + " for {city} homes."),
        href: `/city/service#${city.slug}--${svc.slug}--${x.slug}`,
      }));

  const crumbs = [
    { label: "Home", href: href("index.html") },
    { label: "Service Areas", href: href("ServiceAreas.html") },
    { label: `${city.name}, TX`, href: `/city/${city.slug}` },
  ];
  if (sub) {
    crumbs.push({ label: svc.name, href: `/city/service#${city.slug}--${svc.slug}` });
  }

  const seoPath = "/tx/" + city.slug + "/" + svc.slug + (sub ? "/" + sub.slug : "");
  const crumbHere = sub ? sub.name : svc.name;
  const faqs = buildServiceFaqs(key, label, city.name, city.county, city.roof, city.hoas, city.note);
  const nearby = CITIES.filter((x) => x.slug !== city.slug).map((x) => ({
    name: `${label} in ${x.name}`,
    href: `/city/service#${x.slug}--${svc.slug}${sub ? "--" + sub.slug : ""}`,
  }));

  const why = [
    "Free, no-pressure inspections and written estimates",
    "Local Houston team serving " + city.name + " and nearby communities",
    "Quality materials from trusted manufacturers",
    "50-year workmanship warranty and easy financing",
  ];

  const know = [
    { k: "Services", v: [svc.name].concat(svc.sub.map((x) => x.name)).join(", ") },
    { k: "Service Area", v: `${city.name}, TX (${city.county}) and nearby communities` },
    { k: "Warranty", v: "50-year workmanship warranty" },
    { k: "Free Quotes", v: "Call 832-732-1212 or request a free estimate online" },
    { k: "Financing", v: "Easy financing options available" },
    { k: "Reputation", v: "4.9-star Google rating from 200+ reviews" },
  ];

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
          <CitySidebar
            city={city}
            hubCls="sbl"
            activeSvc={svc.slug}
            activeSub={sub ? sub.slug : ""}
          />
          <main style={{ minWidth: 0 }}>
            <section
              style={{
                position: "relative",
                background: `#2a2a2a url(${pg.banner}) center/cover no-repeat`,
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
                  gap: 14,
                  color: "#ffffff",
                }}
              >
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
                  {pg.h1}
                </h1>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "#e3d26a",
                  }}
                >
                  {pg.kicker}
                </span>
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
                  {pg.intro}
                </p>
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
                  }}
                >
                  {pg.cta}
                </Link>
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
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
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
                    {pg.whatH}
                  </h2>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#4a4a4a" }}>{pg.whatP}</p>
                </div>
                <img
                  src={pg.img}
                  alt={`${pg.h1} in ${city.name}, TX`}
                  style={{
                    width: "100%",
                    height: 360,
                    objectFit: "cover",
                    borderRadius: 8,
                    display: "block",
                  }}
                />
              </div>
            </section>

            {cards.length > 0 ? (
              <section style={{ padding: "0 32px 80px" }}>
                <div
                  style={{
                    maxWidth: 1100,
                    margin: "0 auto",
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                  }}
                >
                  <h2
                    className="h2"
                    style={{
                      margin: 0,
                      fontSize: 32,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      color: "#343434",
                      textAlign: "center",
                    }}
                  >
                    Local {svc.name} Services In {city.name}, TX
                  </h2>
                  <div
                    className="g3"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: 14,
                    }}
                  >
                    {cards.map((s) => (
                      <Link
                        key={s.name}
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
                            left: 18,
                            right: 18,
                            bottom: 24,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            gap: 8,
                          }}
                        >
                          <span style={{ fontSize: 20, fontWeight: 600 }}>{s.name} →</span>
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
            ) : null}

            <section style={{ padding: "72px 32px", background: "#f7f5ee" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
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
                  {pg.listH}
                </h2>
                {pg.list.map((l) => (
                  <div key={l.n} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <span
                      style={{
                        flex: "0 0 30px",
                        height: 30,
                        borderRadius: "50%",
                        background: "#b49609",
                        color: "#ffffff",
                        fontWeight: 800,
                        fontSize: 14,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {l.n}
                    </span>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "#4a4a4a" }}>
                      <b style={{ color: "#2b2b2b" }}>{l.t}:</b> {l.d}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ padding: "72px 32px", background: "#262626", color: "#ffffff" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <h2 style={{ margin: 0, fontSize: 30, fontWeight: 800, textTransform: "uppercase" }}>
                  Why Choose The Crescent Builders In {city.name}?
                </h2>
                {why.map((w) => (
                  <div key={w} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <span
                      style={{
                        flex: "0 0 32px",
                        height: 32,
                        borderRadius: "50%",
                        border: "2px solid #e3d26a",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#e3d26a"
                        strokeWidth={3}
                        aria-hidden
                      >
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                    </span>
                    <span style={{ fontSize: 16, fontWeight: 600 }}>{w}</span>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ padding: "72px 32px", background: "#1f1f1f", color: "#ffffff" }}>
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
                  Trusted By {city.name} Homeowners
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

            <section style={{ padding: "80px 32px", background: "#f7f5ee" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <h2
                  className="h2"
                  style={{
                    margin: "0 0 12px",
                    fontSize: 30,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    color: "#343434",
                  }}
                >
                  Frequently Asked Questions About {label} In {city.name}
                </h2>
                {faqs.map((f) => (
                  <details
                    key={f.q}
                    style={{
                      border: "1px solid #e6e3d6",
                      borderRadius: 6,
                      background: "#ffffff",
                    }}
                  >
                    <summary
                      className="fq"
                      style={{
                        padding: "18px 20px",
                        display: "flex",
                        gap: 14,
                        alignItems: "center",
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      <span
                        className="pm"
                        style={{
                          color: "#b49609",
                          fontSize: 22,
                          lineHeight: 1,
                          transition: "transform .2s",
                        }}
                      >
                        +
                      </span>
                      {f.q}
                    </summary>
                    <p
                      style={{
                        margin: 0,
                        padding: "0 20px 20px 56px",
                        fontSize: 15,
                        lineHeight: 1.7,
                        color: "#4a4a4a",
                      }}
                    >
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section style={{ padding: "72px 32px", background: "#262626", color: "#ffffff" }}>
              <div
                className="g2"
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 40,
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
                  <h2 style={{ margin: 0, fontSize: 32, fontWeight: 800, textTransform: "uppercase" }}>
                    Ready To Get Started?
                  </h2>
                  <span style={{ fontSize: 16, color: "#e0e0e0" }}>
                    Schedule your free {label.toLowerCase()} estimate in {city.name} today!
                  </span>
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
                    {pg.cta}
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

            <section style={{ padding: "64px 32px" }}>
              <div
                style={{
                  maxWidth: 1100,
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <h2
                  className="h2"
                  style={{
                    margin: "0 0 8px",
                    fontSize: 28,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    color: "#343434",
                  }}
                >
                  What To Know About Our {city.name} {svc.name} Services
                </h2>
                {know.map((s) => (
                  <div key={s.k} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.6 }}>
                    <span style={{ color: "#b49609", fontWeight: 800 }}>•</span>
                    <span>
                      <b>{s.k}:</b> {s.v}
                    </span>
                  </div>
                ))}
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
                {label} Near {city.name}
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
                    {t.name}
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