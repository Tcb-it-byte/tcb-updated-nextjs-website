"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import { href, asset } from "@/lib/links";

const GHL_WEBHOOK =
  "https://services.leadconnectorhq.com/hooks/iDCmatHxAlcIpgxivE9r/webhook-trigger/0a540169-cab2-4f7d-9e28-cbf49ef4f482";

export default function CalculatorPage() {
  useEffect(() => {
    function bindRoofVToGHL() {
      const w = window as unknown as {
        roofv?: { on: (ev: string, cb: (evt: { data?: Record<string, string | number> }) => void) => void };
      };
      if (!w.roofv || typeof w.roofv.on !== "function") {
        setTimeout(bindRoofVToGHL, 300);
        return;
      }
      w.roofv.on("lead", function (evt) {
        const d = (evt && evt.data) || {};
        const fullName = String(d.name || d.fullName || "").trim();
        const parts = fullName ? fullName.split(/\s+/) : [];
        const params = new URLSearchParams();
        params.append("first_name", String(d.firstName || parts[0] || "RoofV Lead"));
        params.append("last_name", String(d.lastName || parts.slice(1).join(" ") || ""));
        params.append("phone_number", String(d.phone || d.phoneNumber || ""));
        params.append("email_address", String(d.email || ""));
        params.append("street_address", String(d.address || d.label || ""));
        params.append("project_type", "Roofing (Instant Satellite Measurement)");
        params.append("how_did_you_hear_about_us", "Website - RoofV Instant Calculator");
        const details = [
          d.address ? "Property: " + d.address : "",
          d.squares ? "Roof Squares: " + d.squares : "",
          d.areaSqFt || d.sqft ? "Roof Area: " + (d.areaSqFt || d.sqft) + " sq ft" : "",
          d.pitch ? "Pitch: " + d.pitch : "",
          d.message ? "Notes: " + d.message : "",
        ]
          .filter(Boolean)
          .join(" | ");
        params.append("notes", details);
        params.append("source_page", "Calculator.html");
        fetch(GHL_WEBHOOK, { method: "POST", body: params, keepalive: true }).catch(() => {});
      });
    }
    bindRoofVToGHL();
  }, []);

  const factors = [
    { t: "Size of your roof", icon: asset("./assets/169de49c7b9a9f207f8dc64a60b607eb.png") },
    { t: "Slope of your roof", icon: asset("./assets/28dda9b1cffe8ee8220458fb1c3e48f0.png") },
    {
      t: "Time of year or season work is performed",
      icon: asset("./assets/3f0ec9ee17164616f3dcc9e0167dec9f.png"),
    },
    { t: "Type of roof", icon: asset("./assets/76caef2463f6c503afb4bf4d3043706d.png") },
  ];

  const cityCols = [
    {
      rows: [
        { city: "Houston, TX", range: "$7,440 – $18,320" },
        { city: "Katy, TX", range: "$10,120 – $19,280" },
        { city: "Sugar Land, TX", range: "$10,055 – $19,157" },
        { city: "Pearland, TX", range: "$7,054 – $17,369" },
        { city: "Cypress, TX", range: "$9,958 – $18,973" },
        { city: "The Woodlands, TX", range: "$15,201 – $32,092" },
        { city: "Spring, TX", range: "$7,440 – $18,320" },
        { city: "Missouri City, TX", range: "$10,055 – $19,157" },
        { city: "Bellaire, TX", range: "$15,201 – $32,092" },
      ],
    },
    {
      rows: [
        { city: "Tomball, TX", range: "$8,153 – $33,665" },
        { city: "Humble, TX", range: "$7,405 – $30,578" },
        { city: "Pasadena, TX", range: "$6,910 – $28,534" },
        { city: "Kingwood, TX", range: "$9,761 – $40,308" },
        { city: "Friendswood, TX", range: "$8,905 – $36,772" },
        { city: "League City, TX", range: "$8,014 – $33,092" },
        { city: "Richmond, TX", range: "$7,613 – $31,437" },
        { city: "Fulshear, TX", range: "$8,969 – $37,037" },
      ],
    },
  ];

  const matCost = [
    {
      name: "Asphalt",
      range: "$7,849.20 – $19,327.60",
      img: asset("./assets/c30e2b2ad658df3ed6a72590a294cdba.jpg"),
    },
    {
      name: "Metal",
      range: "$23,547.60 – $57,982.80",
      img: asset("./assets/6083c7f2d3bbc5c7a45dbf38210f85fb.jpg"),
    },
  ];

  const sqftRows = [
    ["1,000 sq ft", "$4,830 – $8,710"],
    ["1,100 sq ft", "$5,115 – $12,595"],
    ["1,200 sq ft", "$5,580 – $13,740"],
    ["1,300 sq ft", "$6,045 – $14,885"],
    ["1,400 sq ft", "$6,510 – $16,030"],
    ["1,500 sq ft", "$6,975 – $17,175"],
    ["1,750 sq ft", "$9,415 – $17,937"],
    ["2,000 sq ft", "$10,760 – $20,500"],
    ["2,200 sq ft", "$11,836 – $22,550"],
    ["2,500 sq ft", "$13,450 – $25,625"],
    ["3,000 sq ft", "$14,850 – $31,350"],
  ].map(([a, b]) => ({ a, b }));

  const years = Array.from({ length: 43 }, (_, n) => 1984 + n);
  const asphalt = [
    2.1, 2.15, 2.05, 1.95, 2.0, 2.0, 2.02, 2.02, 1.98, 2.0, 1.95, 2.05, 2.05, 2.02, 2.02, 2.0, 2.1,
    2.2, 2.25, 2.3, 2.35, 2.6, 2.9, 3.0, 3.6, 4.5, 4.55, 4.7, 4.65, 4.8, 4.7, 4.7, 4.65, 4.65, 4.9,
    5.1, 5.2, 5.8, 6.9, 7.1, 7.35, 7.45, 7.6,
  ];
  const metal = [
    4.3, 4.35, 4.2, 4.0, 4.05, 4.05, 4.05, 4.1, 4.05, 4.05, 4.0, 4.15, 4.15, 4.1, 4.1, 4.1, 4.3, 4.4,
    4.55, 4.7, 4.75, 5.35, 5.85, 6.0, 7.4, 9.1, 9.15, 9.45, 9.3, 9.65, 9.4, 9.4, 9.35, 9.3, 9.85,
    10.25, 10.5, 11.65, 13.75, 14.25, 14.7, 14.95, 15.15,
  ];
  const X = (k: number) => 60 + k * (925 / 42);
  const Y = (v: number) => 290 - v * (270 / 16);
  const pts = (arr: number[]) =>
    arr.map((v, k) => X(k).toFixed(1) + "," + Y(v).toFixed(1)).join(" ");
  const dots = (arr: number[], nm: string) =>
    arr.map((v, k) => ({
      x: X(k).toFixed(1),
      y: Y(v).toFixed(1),
      tip: nm + " " + years[k] + ": $" + v.toFixed(2) + "/sq ft",
    }));
  const asphaltPts = pts(asphalt);
  const metalPts = pts(metal);
  const asphaltDots = dots(asphalt, "Asphalt");
  const metalDots = dots(metal, "Metal");
  const yTicks = [0, 2, 4, 6, 8, 10, 12, 14, 16].map((v) => ({
    y: Y(v).toFixed(1),
    ty: (Y(v) + 4).toFixed(1),
    label: "$" + v,
  }));
  const xTicks = [1984, 1992, 2001, 2009, 2018, 2026].map((yr) => ({
    x: X(yr - 1984).toFixed(1),
    label: String(yr),
  }));

  const other = [
    {
      t: "Roof Pitch",
      icon: asset("./assets/241d32a2dce1b2931c7380cd3cef5029.png"),
      d: "Steeper roofs need more labor, safety equipment and time to install, which raises the cost. Low-pitch roofs are easier for crews to access and usually more affordable.",
    },
    {
      t: "Seasonal Demand",
      icon: asset("./assets/3f0ec9ee17164616f3dcc9e0167dec9f.png"),
      d: "In Houston, demand spikes after spring storms and during hurricane season, which can drive up prices and wait times. Scheduling in the late fall or winter may help you secure lower rates.",
    },
  ];

  const faqs = [
    {
      q: "How much does a new roof cost in Houston?",
      a: "In Greater Houston, a full asphalt roof replacement typically costs between $7,850 and $19,300, though your cost can vary based on roof size, pitch, complexity, material and local conditions like wind and hail requirements.",
    },
    {
      q: "How much does it cost to replace a 2,000 sq ft roof in Houston?",
      a: "A 2,000 sq ft roof typically costs about $10,760 – $20,500 to replace, depending on the material, roof pitch and how many layers need to be torn off.",
    },
    {
      q: "What time of year is the cheapest to replace a roof in Houston?",
      a: "Late fall and winter are usually the best times to book, since demand is lower than in spring storm season and summer. Houston’s mild winters also make it a good time for installation.",
    },
    {
      q: "How accurate is the roof cost calculator?",
      a: "The calculator gives you a reliable price range based on your roof’s measured size and pitch. For an exact price, we’ll inspect your roof and give you a free, detailed written estimate.",
    },
    {
      q: "Does homeowners insurance pay for a new roof in Houston?",
      a: "Often, yes, if the damage was caused by a covered event like hail, wind or a fallen tree. Wear and tear isn’t usually covered. We document storm damage with photos to help with your claim.",
    },
    {
      q: "Can I finance my new roof?",
      a: "Yes. We offer easy financing options with affordable monthly payments, so you can protect your home now and pay over time. Ask about financing during your free estimate.",
    },
  ];

  return (
    <div
      style={{
        fontFamily: "Montserrat, system-ui, sans-serif",
        color: "#2b2b2b",
        background: "#ffffff",
      }}
    >
      <Script src="https://roofv.ai/embed/v1.js" strategy="afterInteractive" />

      <section
        style={{
          position: "relative",
          background: `#2a2a2a url(${asset("./assets/c30e2b2ad658df3ed6a72590a294cdba.jpg")}) center/cover no-repeat`,
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(18,18,18,.74)" }} />
        <div
          style={{
            position: "relative",
            maxWidth: 1240,
            margin: "0 auto",
            padding: "100px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            color: "#ffffff",
          }}
        >
          <h1
            className="h1"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 58,
              textTransform: "uppercase",
              lineHeight: 1.05,
            }}
          >
            Greater Houston Roof Cost Calculator
          </h1>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 22,
              color: "#d9c75a",
              textTransform: "uppercase",
            }}
          >
            Free Roofing Price Estimates
          </span>
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <Link
              className="btn"
              href={href("Estimate.html")}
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
              Get A FREE Roofing Estimate
            </Link>
            <Link href={href("Financing.html")} style={{ color: "#ffffff", fontWeight: 600 }}>
              Roof Financing
            </Link>
          </div>
        </div>
      </section>

      <details style={{ background: "#f7f5ee", borderBottom: "1px solid #e6e3d6" }}>
        <summary
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "16px 24px",
            fontWeight: 700,
            display: "flex",
            gap: 8,
          }}
        >
          In This Article{" "}
          <span className="pm" style={{ color: "#b49609", transition: "transform .2s" }}>
            ›
          </span>
        </summary>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "0 24px 18px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 28px",
            fontSize: 15,
          }}
        >
          <a href="#calc">Calculate Your Roof Costs</a>
          <a href="#factors">What Affects Roof Cost</a>
          <a href="#area">Costs In Your Area</a>
          <a href="#sqft">Cost By Square Footage</a>
          <a href="#history">Historical Costs</a>
          <a href="#insurance">Insurance</a>
          <a href="#faq">FAQs</a>
        </div>
      </details>

      <section id="calc" style={{ padding: "80px 24px", background: "#ffffff" }}>
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            background: "#ffffff",
            borderRadius: 10,
            boxShadow: "0 12px 40px rgba(0,0,0,.12)",
            padding: "40px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            borderTop: "5px solid #b49609",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 32,
              textTransform: "uppercase",
              color: "#343434",
              textAlign: "center",
            }}
          >
            Get an instant roof measurement
          </h2>
          <p
            style={{
              margin: "0 auto 10px",
              maxWidth: 680,
              textAlign: "center",
              color: "#4a4a4a",
              fontSize: 16,
              lineHeight: 1.5,
            }}
          >
            Enter your address to see your roof measured from satellite imagery, then request a
            quote from The Crescent Builders.
          </p>
          <div
            id="cb-roofv-widget"
            data-roofv-widget
            data-roofv-key="rv_ijpajejy3crtirvuossfphib"
            data-roofv-accent="b49609"
          />
          <p
            className="roofv-credit"
            style={{ margin: "6px 0 0", fontSize: 13, color: "#6b6b6b", textAlign: "center" }}
          >
            Instant roof measurement powered by <a href="https://roofv.ai">RoofV</a>
          </p>
        </div>
      </section>

      <section
        id="factors"
        style={{
          position: "relative",
          padding: "80px 24px 0",
          background: `#e9f0f6 url(${asset("./assets/bae45d35145df55aa1af94615559195f.jpg")}) center bottom/100% auto no-repeat`,
          minHeight: 560,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 22,
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 40,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#343434",
            }}
          >
            How Much Does A New Roof Cost In Houston?
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#343434" }}>
            A new roof in Greater Houston will cost between{" "}
            <b>$7,850 and $19,300 on average</b>. The cost of a roof replacement on your home will
            depend on:
          </p>
          <div
            className="g4"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: 14,
              width: "100%",
              maxWidth: 820,
            }}
          >
            {factors.map((f) => (
              <div
                key={f.t}
                style={{
                  background: "#ffffff",
                  borderRadius: 8,
                  padding: "22px 14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  boxShadow: "0 8px 24px rgba(0,0,0,.08)",
                }}
              >
                <img src={f.icon} alt="" style={{ height: 62, maxWidth: "100%", objectFit: "contain" }} />
                <b style={{ fontSize: 14, color: "#343434" }}>{f.t}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="area" style={{ padding: "88px 24px" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 36,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#343434",
            }}
          >
            Average Roof Replacement Costs In Your Area
          </h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#4a4a4a" }}>
            The table below shows a price range for roof replacement projects based on each city’s
            average-sized home. Use the roof cost calculator above or contact The Crescent Builders
            for a detailed estimate based on your home’s exact specifications.
          </p>
          <details open style={{ background: "#f7f5ee", borderRadius: 8, border: "1px solid #e6e3d6" }}>
            <summary
              style={{
                padding: "18px 22px",
                fontWeight: 700,
                color: "#8c7406",
                display: "flex",
                gap: 8,
                alignItems: "center",
              }}
            >
              Cost Per City{" "}
              <span className="pm" style={{ transition: "transform .2s" }}>
                ⌄
              </span>
            </summary>
            <div
              className="g2"
              style={{
                padding: "0 22px 22px",
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 20,
                alignItems: "start",
              }}
            >
              {cityCols.map((col, i) => (
                <table
                  key={i}
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    background: "#ffffff",
                    borderRadius: 6,
                    overflow: "hidden",
                    fontSize: 15,
                  }}
                >
                  <thead>
                    <tr style={{ background: "#262626", color: "#ffffff" }}>
                      <th scope="col" style={{ textAlign: "left", padding: "14px 16px" }}>
                        City
                      </th>
                      <th scope="col" style={{ textAlign: "left", padding: "14px 16px" }}>
                        Average Roof Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {col.rows.map((r) => (
                      <tr key={r.city} style={{ borderBottom: "1px solid #efece1" }}>
                        <td style={{ padding: "11px 16px" }}>{r.city}</td>
                        <td style={{ padding: "11px 16px", fontWeight: 600 }}>{r.range}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
          </details>
        </div>
      </section>

      <section
        className="g2"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          background: "#f3f1ea",
          alignItems: "center",
        }}
      >
        <img
          src={asset("./assets/58ad0afff97bf2c9c611387cf4f7ca90.jpg")}
          alt="Roofer installing a metal roof panel"
          style={{
            width: "100%",
            height: "100%",
            minHeight: 460,
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            padding: "64px 56px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            maxWidth: 640,
            boxSizing: "border-box",
          }}
        >
          <h2
            className="h2"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 36,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#343434",
            }}
          >
            How Roof Material And Size Affect Your Cost
          </h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#4a4a4a" }}>
            The material you choose and the size of your roof are the biggest factors in your total
            cost. Asphalt shingles are a budget-friendly, durable option and the most popular
            roofing material in the U.S. A premium material like metal costs more upfront in
            exchange for a longer lifespan and better heat reflection. And the larger your roof’s
            surface area, the more material and labor it takes.
          </p>
          <h3 style={{ margin: "8px 0 0", fontSize: 20, fontWeight: 800, color: "#343434" }}>
            Average Roof Replacement Costs In Houston By Roof Material
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 12,
            }}
          >
            {matCost.map((m) => (
              <div
                key={m.name}
                style={{
                  position: "relative",
                  borderRadius: 6,
                  overflow: "hidden",
                  minHeight: 120,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  color: "#ffffff",
                  background: `#2a2a2a url(${m.img}) center/cover`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(18,18,18,.62)",
                  }}
                />
                <b style={{ position: "relative", fontSize: 18 }}>{m.name}</b>
                <span
                  style={{
                    position: "relative",
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#e3d26a",
                  }}
                >
                  {m.range}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sqft" style={{ padding: "88px 24px" }}>
        <div
          className="g2"
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <h2
              className="h2"
              style={{
                margin: 0,
                fontFamily: "Montserrat, sans-serif",
                fontSize: 36,
                fontWeight: 800,
                textTransform: "uppercase",
                color: "#343434",
              }}
            >
              Average Roof Replacement Costs By Square Footage
            </h2>
            <table
              style={{
                width: "100%",
                maxWidth: 460,
                borderCollapse: "collapse",
                background: "#f7f5ee",
                borderRadius: 6,
                overflow: "hidden",
                fontSize: 15,
              }}
            >
              <thead>
                <tr style={{ background: "#262626", color: "#ffffff" }}>
                  <th scope="col" style={{ textAlign: "left", padding: "14px 18px" }}>
                    Roof Square Footage
                  </th>
                  <th scope="col" style={{ textAlign: "left", padding: "14px 18px" }}>
                    Roof Cost
                  </th>
                </tr>
              </thead>
              <tbody>
                {sqftRows.map((r) => (
                  <tr key={r.a} style={{ borderBottom: "1px solid #e6e3d6" }}>
                    <td style={{ padding: "10px 18px" }}>{r.a}</td>
                    <td style={{ padding: "10px 18px", fontWeight: 600 }}>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <img
            src={asset("./assets/bb1b2b9dfc645f61ae6e17355bd83202.jpg")}
            alt="Cutaway of roof layers: shingles, underlayment, decking and rafters"
            style={{ width: "100%", maxWidth: 560, justifySelf: "center", display: "block" }}
          />
        </div>
      </section>

      <section id="history" style={{ padding: "24px 24px 88px" }}>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            alignItems: "center",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 800,
              color: "#343434",
              textAlign: "center",
            }}
          >
            Roof Material Costs: 1984–2026
            <br />
            <span style={{ fontSize: 15, fontWeight: 600, color: "#4a4a4a" }}>
              (Avg. Price / Sq. Ft. – USD)
            </span>
          </h2>
          <div style={{ display: "flex", gap: 20, fontSize: 14, fontWeight: 600 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span
                style={{ width: 14, height: 14, borderRadius: "50%", background: "#343434" }}
              />
              Asphalt
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span
                style={{ width: 14, height: 14, borderRadius: "50%", background: "#b49609" }}
              />
              Metal
            </span>
          </div>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <svg
              viewBox="0 0 1000 330"
              role="img"
              aria-label="Line chart: average roof material cost per square foot from 1984 to 2026. Asphalt rose from about $2.10 to $7.60; metal rose from about $4.30 to $15.15, with sharp spikes around 2008 to 2009 and 2021 to 2022."
              style={{
                width: "100%",
                minWidth: 760,
                height: "auto",
                display: "block",
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              {yTicks.map((t) => (
                <g key={t.label}>
                  <line x1="60" x2="985" y1={t.y} y2={t.y} stroke="#ece9df" strokeWidth="1" />
                  <text
                    x="50"
                    y={t.ty}
                    textAnchor="end"
                    fontSize="12"
                    fontWeight="700"
                    fill="#343434"
                  >
                    {t.label}
                  </text>
                </g>
              ))}
              {xTicks.map((t) => (
                <g key={t.label}>
                  <line x1={t.x} x2={t.x} y1="20" y2="290" stroke="#ece9df" strokeWidth="1" />
                  <text
                    x={t.x}
                    y="312"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#343434"
                  >
                    {t.label}
                  </text>
                </g>
              ))}
              <polyline
                points={asphaltPts}
                fill="none"
                stroke="#343434"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polyline
                points={metalPts}
                fill="none"
                stroke="#b49609"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {asphaltDots.map((d, i) => (
                <circle key={"a" + i} cx={d.x} cy={d.y} r="3" fill="#343434">
                  <title>{d.tip}</title>
                </circle>
              ))}
              {metalDots.map((d, i) => (
                <circle key={"m" + i} cx={d.x} cy={d.y} r="3" fill="#b49609">
                  <title>{d.tip}</title>
                </circle>
              ))}
            </svg>
          </div>
        </div>
      </section>

      <section id="other" style={{ padding: "0 24px 72px" }}>
        <div
          style={{
            maxWidth: 1240,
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
              fontFamily: "Montserrat, sans-serif",
              fontSize: 36,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#343434",
            }}
          >
            Other Factors Impacting Roof Replacement Costs
          </h2>
          <div
            className="g2"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 14,
            }}
          >
            {other.map((o) => (
              <div
                key={o.t}
                style={{
                  background: "#f7f5ee",
                  borderRadius: 8,
                  padding: 28,
                  display: "flex",
                  gap: 22,
                  alignItems: "center",
                }}
              >
                <img
                  src={o.icon}
                  alt=""
                  style={{ width: 76, height: 60, objectFit: "contain", flex: "0 0 auto" }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <b style={{ fontSize: 18, color: "#343434" }}>{o.t}</b>
                  <span style={{ fontSize: 15, lineHeight: 1.65, color: "#4a4a4a" }}>{o.d}</span>
                </div>
              </div>
            ))}
          </div>
          <div id="insurance" style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
            <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#343434" }}>
              Will Insurance Cover My Roof Replacement?
            </h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "#4a4a4a" }}>
              In many cases, insurance will cover a roof replacement if the damage is caused by
              events outside your control, like hail, high winds, hurricanes or falling trees, all
              common in Houston. Coverage varies widely by policy, including your wind and hail
              deductible, so review your coverage details. Damage from general wear and tear or an
              aging roof typically isn’t covered.
            </p>
          </div>
        </div>
      </section>

      <section
        className="g3"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          minHeight: 340,
          background: "#1f1f1f",
        }}
      >
        <div
          style={{
            minHeight: 340,
            background: `#2a2a2a url(${asset("./assets/cdc279f80cb8e64e2931e66ed520ee8c.jpg")}) center/cover no-repeat`,
          }}
        />
        <div
          style={{
            background: "#262626",
            color: "#ffffff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            padding: "48px 24px",
            textAlign: "center",
          }}
        >
          <h2 style={{ margin: 0, fontSize: 34, fontWeight: 800, textTransform: "uppercase" }}>
            Ready To Get Started?
          </h2>
          <span style={{ fontSize: 16, color: "#e8e8e8" }}>
            Get a free roofing estimate in Houston today!
          </span>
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
              marginTop: 6,
            }}
          >
            Get A FREE Roofing Estimate
          </Link>
        </div>
        <div
          style={{
            minHeight: 340,
            background: `#2a2a2a url(${asset("./assets/50f3dbf1826796515c6b36c1f95c1f2f.jpg")}) center/cover no-repeat`,
          }}
        />
      </section>

      <section id="faq" style={{ padding: "88px 24px", background: "#f7f5ee" }}>
        <div
          style={{
            maxWidth: 1240,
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
              fontFamily: "Montserrat, sans-serif",
              fontSize: 34,
              fontWeight: 800,
              textTransform: "uppercase",
              color: "#343434",
            }}
          >
            Frequently Asked Questions
          </h2>
          {faqs.map((f) => (
            <details
              key={f.q}
              style={{ border: "1px solid #e6e3d6", borderRadius: 6, background: "#ffffff" }}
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
                  style={{ color: "#b49609", fontSize: 22, lineHeight: 1, transition: "transform .2s" }}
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
    </div>
  );
}
