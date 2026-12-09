"use client";

import Link from "next/link";
import { useState } from "react";
import { href, asset } from "@/lib/links";

const WEBHOOK =
  "https://services.leadconnectorhq.com/hooks/iDCmatHxAlcIpgxivE9r/webhook-trigger/0a540169-cab2-4f7d-9e28-cbf49ef4f482";

const TYPE_NAMES = ["Roofing", "Siding", "Windows", "Gutters"];

export default function EstimateForm() {
  const [v, setV] = useState({
    first: "",
    last: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    email: "",
  });
  const [types, setTypes] = useState<Record<string, boolean>>({});
  const [apt, setApt] = useState(false);
  const [call, setCall] = useState(false);
  const [done, setDone] = useState(false);
  const [hear, setHear] = useState("");
  const [notes, setNotes] = useState("");

  const anyType = TYPE_NAMES.some((n) => types[n]);
  const ready = Object.values(v).every((x) => String(x).trim()) && anyType;

  const setField =
    (k: keyof typeof v) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setV((prev) => ({ ...prev, [k]: e.target.value }));

  const submit = () => {
    const ref = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("cb_ref_page") : null;
    const source_page = ref ? `Estimate.html (from ${ref})` : "Estimate.html";
    fetch(WEBHOOK, {
      method: "POST",
      body: new URLSearchParams({
        first_name: v.first || "",
        last_name: v.last || "",
        street_address: v.street || "",
        city: v.city || "",
        state: v.state || "",
        zip_code: v.zip || "",
        phone_number: v.phone || "",
        email_address: v.email || "",
        project_type: Object.keys(types)
          .filter((k) => types[k])
          .join(", "),
        how_did_you_hear_about_us: hear || "",
        notes: notes || "",
        source_page,
      }),
      keepalive: true,
    });
    setDone(true);
  };

  return (
    <div
      style={{
        fontFamily: "Montserrat, system-ui, sans-serif",
        color: "#2b2b2b",
        background: "#f7f5ee",
      }}
    >
      <section
        style={{
          position: "relative",
          background: `#2a2a2a url(${asset("./assets/8a64027d8f4f6e9adb38811f9a478b5f.jpg")}) center/cover no-repeat`,
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "rgba(18,18,18,.72)" }} />
        <div
          style={{
            position: "relative",
            maxWidth: 1000,
            margin: "0 auto",
            padding: "80px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            color: "#ffffff",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <h1
            className="h1"
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 52,
              textTransform: "uppercase",
              lineHeight: 1.1,
            }}
          >
            Get A Free Inspection &amp; Estimate
          </h1>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: 20,
              color: "#d9c75a",
              textTransform: "uppercase",
            }}
          >
            Quotes For Roofing, Siding, Windows, And More In Greater Houston
          </span>
          <p
            style={{
              margin: "0 auto",
              fontSize: 18,
              lineHeight: 1.6,
              color: "#e8e8e8",
              maxWidth: 700,
              textAlign: "center",
            }}
          >
            Tell us a little about your project and a Crescent Builders specialist will contact you
            to schedule your free inspection and no-obligation estimate. Prefer to talk? Call our
            Houston team today.
          </p>
          <div style={{ position: "relative" }}>
            <button
              type="button"
              onClick={() => setCall((c) => !c)}
              aria-expanded={call}
              style={{
                background: "#b49609",
                color: "#ffffff",
                border: 0,
                borderRadius: 4,
                padding: "14px 26px",
                fontWeight: 700,
                cursor: "pointer",
                textTransform: "uppercase",
              }}
            >
              Call Us ▾
            </button>
            {call && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  marginTop: 6,
                  background: "#ffffff",
                  borderRadius: 6,
                  boxShadow: "0 10px 28px rgba(0,0,0,.25)",
                  minWidth: 240,
                  padding: "8px 0",
                  display: "flex",
                  flexDirection: "column",
                  zIndex: 5,
                  textAlign: "left",
                }}
              >
                <a
                  href="tel:+18327321212"
                  style={{ color: "#2b2b2b", textDecoration: "none", padding: "10px 18px" }}
                >
                  <b>Houston Office</b> · (832) 732-1212
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div
          style={{
            maxWidth: 820,
            margin: "0 auto",
            background: "#ffffff",
            borderRadius: 10,
            boxShadow: "0 10px 34px rgba(0,0,0,.08)",
            padding: 40,
            borderTop: "5px solid #b49609",
          }}
        >
          {done ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                textAlign: "center",
                padding: "30px 0",
              }}
            >
              <span
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  background: "#b49609",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: 34,
                  textTransform: "uppercase",
                  color: "#343434",
                }}
              >
                Thanks, {v.first}!
              </h2>
              <p style={{ margin: 0, fontSize: 17, color: "#4a4a4a" }}>
                We received your request. A Crescent Builders specialist will call you shortly to
                schedule your free estimate.
              </p>
              <Link href="/" style={{ fontWeight: 700 }}>
                Back to home
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: 32,
                  textTransform: "uppercase",
                  color: "#343434",
                }}
              >
                Request Your Free Estimate
              </h2>
              <div
                className="g2"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 16,
                }}
              >
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  First Name{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <input
                    value={v.first}
                    onChange={setField("first")}
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Last Name{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <input
                    value={v.last}
                    onChange={setField("last")}
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
              </div>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                Street Address{" "}
                <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                <input
                  value={v.street}
                  onChange={setField("street")}
                  style={{
                    border: "1px solid #cfc9b3",
                    borderRadius: 4,
                    padding: 12,
                    fontSize: 16,
                  }}
                />
              </label>
              {apt ? (
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Apt, suite or other
                  <input
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
              ) : (
                <button
                  type="button"
                  onClick={() => setApt(true)}
                  style={{
                    alignSelf: "flex-start",
                    background: "none",
                    border: 0,
                    color: "#b49609",
                    fontWeight: 700,
                    cursor: "pointer",
                    padding: "4px 0",
                    marginTop: -8,
                  }}
                >
                  + Add apt, suite or other
                </button>
              )}
              <div
                className="g3"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 16,
                }}
              >
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  City{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <input
                    value={v.city}
                    onChange={setField("city")}
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  State{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <select
                    value={v.state}
                    onChange={setField("state")}
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: "12px 8px",
                      fontSize: 16,
                      background: "#ffffff",
                    }}
                  >
                    <option value="">Select Your State</option>
                    <option value="TX">Texas</option>
                  </select>
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Zip Code{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <input
                    value={v.zip}
                    onChange={setField("zip")}
                    inputMode="numeric"
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
              </div>
              <div
                className="g2"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 16,
                }}
              >
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Phone Number{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <input
                    type="tel"
                    value={v.phone}
                    onChange={setField("phone")}
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Email Address{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>Required</span>
                  <input
                    type="email"
                    value={v.email}
                    onChange={setField("email")}
                    style={{
                      border: "1px solid #cfc9b3",
                      borderRadius: 4,
                      padding: 12,
                      fontSize: 16,
                    }}
                  />
                </label>
              </div>
              <fieldset
                style={{
                  border: 0,
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <legend
                  style={{
                    fontWeight: 600,
                    fontSize: 14,
                    padding: 0,
                    marginBottom: 10,
                  }}
                >
                  Project Type{" "}
                  <span style={{ fontWeight: 500, color: "#8a2a12", fontSize: 12 }}>
                    Required · Select all that apply
                  </span>
                </legend>
                <div
                  className="g2"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 12,
                  }}
                >
                  {TYPE_NAMES.map((n) => {
                    const on = !!types[n];
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setTypes((t) => ({ ...t, [n]: !on }))}
                        aria-pressed={on}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: 18,
                          borderRadius: 8,
                          border: `2px solid ${on ? "#b49609" : "#e0dbc8"}`,
                          background: on ? "#f7f5ee" : "#ffffff",
                          cursor: "pointer",
                          fontWeight: 700,
                          fontSize: 16,
                          textAlign: "left",
                          color: "#2b2b2b",
                        }}
                      >
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 4,
                            border: "2px solid #b49609",
                            background: on ? "#b49609" : "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#ffffff",
                            fontSize: 14,
                          }}
                        >
                          {on ? "✓" : ""}
                        </span>
                        {n}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                How Did You Hear About Us?
                <select
                  id="cb-hear-select"
                  value={hear}
                  onChange={(e) => setHear(e.target.value)}
                  style={{
                    border: "1px solid #cfc9b3",
                    borderRadius: 4,
                    padding: "12px 8px",
                    fontSize: 16,
                    background: "#ffffff",
                  }}
                >
                  <option value="">Select an option</option>
                  <option>Google search</option>
                  <option>Social media</option>
                  <option>Friend or neighbor</option>
                  <option>Yard sign</option>
                  <option>Other</option>
                </select>
              </label>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                Notes
                <textarea
                  rows={4}
                  placeholder="Is there anything you'd like to tell us about your project?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{
                    border: "1px solid #cfc9b3",
                    borderRadius: 4,
                    padding: 12,
                    fontSize: 16,
                    resize: "vertical",
                  }}
                />
              </label>
              <button
                type="button"
                onClick={submit}
                disabled={!ready}
                style={{
                  background: "#b49609",
                  color: "#ffffff",
                  border: 0,
                  borderRadius: 4,
                  padding: 18,
                  fontWeight: 700,
                  fontSize: 17,
                  cursor: "pointer",
                  textTransform: "uppercase",
                  letterSpacing: ".05em",
                  opacity: ready ? 1 : 0.45,
                }}
              >
                Submit
              </button>
              <span style={{ fontSize: 12, color: "#6b6b6b" }}>
                This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of
                Service apply.
              </span>
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: "24px 24px 88px" }}>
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
            style={{
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              fontSize: 36,
              textTransform: "uppercase",
              color: "#343434",
              textAlign: "center",
            }}
          >
            Our Office
          </h2>
          <div
            className="g2"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              background: "#ffffff",
              borderRadius: 8,
              overflow: "hidden",
              maxWidth: 1000,
              width: "100%",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                justifyContent: "center",
              }}
            >
              <b
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: 24,
                  textTransform: "uppercase",
                }}
              >
                Houston Office
              </b>
              <span style={{ fontSize: 16, color: "#4a4a4a" }}>
                1737 Stebbins Dr #230A, Houston, TX 77043
              </span>
              <a href="tel:+18327321212" style={{ fontWeight: 700, fontSize: 18 }}>
                832-732-1212
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=1737+Stebbins+Dr+%23230A+Houston+TX+77043"
                target="_blank"
                rel="noopener"
                className="btn"
                style={{
                  alignSelf: "flex-start",
                  marginTop: 10,
                  background: "#b49609",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontWeight: 700,
                  padding: "12px 20px",
                  borderRadius: 4,
                  fontSize: 14,
                }}
              >
                Get Directions
              </a>
            </div>
            <div style={{ position: "relative", minHeight: 380, background: "#e4e0d2" }}>
              <iframe
                title="Map of The Crescent Builders Houston office, 1737 Stebbins Dr #230A, Houston, TX 77043"
                src="https://maps.google.com/maps?q=The%20Crescent%20Builders%2C%201737%20Stebbins%20Dr%20%23230A%2C%20Houston%2C%20TX%2077043&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
