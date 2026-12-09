/**
 * Build faithful Next.js pages from Design Canvas HTML by exporting
 * rewritten HTML bodies as string modules + thin page wrappers.
 * Expands sc-for/sc-if using a lightweight template pass with PageClient data
 * is too hard; instead we export raw bodies and expand loops in Node using
 * the extracted renderVals data by evaluating scripts carefully.
 *
 * Simpler approach used here:
 * - Extract body between Header/Footer imports
 * - Rewrite links + assets
 * - Convert remaining {{x}} and sc-* into a client HtmlPage that receives
 *   pre-rendered HTML from a Node expansion of static lists where possible.
 * - For fully dynamic pages we already hand-wrote (home, city, estimate, calculator).
 *
 * This script generates app/<route>/legacy.html.ts with the body HTML string
 * AFTER expanding sc-for using JSON data files we'll write per page from DC scripts.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.resolve(ROOT, "../_zip_inspect/TheCrescentBuilders-main");
const APP = path.join(ROOT, "app");

const SKIP = new Set([
  "index.html",
  "Header.dc.html",
  "Footer.dc.html",
  "Estimate.html", // hand-written
  "Calculator.html", // hand-written
]);

// City-* handled by dynamic [slug]
const ROUTE = {
  "Roofing.html": "roofing",
  "RoofRepair.html": "roofing/repair",
  "RoofReplacement.html": "roofing/replacement",
  "RoofInspection.html": "roofing/inspection",
  "Asphalt.html": "roofing/asphalt",
  "MetalRoofing.html": "roofing/metal",
  "ClayTileRoofing.html": "roofing/clay-tile",
  "SolarRoofing.html": "roofing/solar",
  "Siding.html": "siding",
  "SidingInspection.html": "siding/inspection",
  "VinylSiding.html": "siding/vinyl",
  "FiberCementSiding.html": "siding/fiber-cement",
  "CompositeSiding.html": "siding/composite",
  "Windows.html": "windows",
  "WindowInspection.html": "windows/inspection",
  "Gutters.html": "gutters",
  "Doors.html": "doors",
  "Financing.html": "financing",
  "Gallery.html": "gallery",
  "CustomerService.html": "customer-service",
  "Warranty.html": "warranty",
  "Licensing.html": "licensing",
  "Blog.html": "blog",
  "PrivacyPolicy.html": "privacy-policy",
  "ServiceAreas.html": "service-areas",
  "City.html": "city",
  "CityService.html": "city/service",
};

function rewrite(html) {
  let s = html;
  const pairs = [
    [/href="index\.html"/g, 'href="/"'],
    [/href="Roofing\.html"/g, 'href="/roofing"'],
    [/href="RoofRepair\.html"/g, 'href="/roofing/repair"'],
    [/href="RoofReplacement\.html"/g, 'href="/roofing/replacement"'],
    [/href="RoofInspection\.html"/g, 'href="/roofing/inspection"'],
    [/href="Asphalt\.html"/g, 'href="/roofing/asphalt"'],
    [/href="MetalRoofing\.html"/g, 'href="/roofing/metal"'],
    [/href="ClayTileRoofing\.html"/g, 'href="/roofing/clay-tile"'],
    [/href="SolarRoofing\.html"/g, 'href="/roofing/solar"'],
    [/href="Siding\.html"/g, 'href="/siding"'],
    [/href="SidingInspection\.html"/g, 'href="/siding/inspection"'],
    [/href="VinylSiding\.html"/g, 'href="/siding/vinyl"'],
    [/href="FiberCementSiding\.html"/g, 'href="/siding/fiber-cement"'],
    [/href="CompositeSiding\.html"/g, 'href="/siding/composite"'],
    [/href="Windows\.html"/g, 'href="/windows"'],
    [/href="WindowInspection\.html"/g, 'href="/windows/inspection"'],
    [/href="Gutters\.html"/g, 'href="/gutters"'],
    [/href="Doors\.html"/g, 'href="/doors"'],
    [/href="Calculator\.html"/g, 'href="/calculator"'],
    [/href="Financing\.html"/g, 'href="/financing"'],
    [/href="Estimate\.html"/g, 'href="/estimate"'],
    [/href="Gallery\.html"/g, 'href="/gallery"'],
    [/href="CustomerService\.html"/g, 'href="/customer-service"'],
    [/href="Warranty\.html"/g, 'href="/warranty"'],
    [/href="Licensing\.html"/g, 'href="/licensing"'],
    [/href="Blog\.html"/g, 'href="/blog"'],
    [/href="PrivacyPolicy\.html"/g, 'href="/privacy-policy"'],
    [/href="ServiceAreas\.html"/g, 'href="/service-areas"'],
    [/href="City\.html"/g, 'href="/city"'],
    [/href="CityService\.html"/g, 'href="/city/service"'],
    [/href="City-([a-z0-9-]+)\.html"/g, 'href="/city/$1"'],
    [/src="\.\/assets\//g, 'src="/assets/'],
    [/url\(\.\/assets\//g, "url(/assets/"],
    [/href="\.\/assets\//g, 'href="/assets/'],
  ];
  for (const [re, rep] of pairs) s = s.replace(re, rep);
  return s;
}

function extractMeta(html) {
  const title = ((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "").replace(
    /\s*\|\s*The Crescent Builders\s*$/,
    ""
  );
  const desc = (html.match(/name="description"\s+content="([^"]*)"/i) || [])[1] || "";
  return { title, desc };
}

function extractBody(html) {
  const startMark = '<dc-import name="Header"';
  const endMark = '<dc-import name="Footer"';
  let start = html.indexOf(startMark);
  let end = html.indexOf(endMark);
  if (start < 0 || end < 0) {
    const m = html.match(/<\/helmet>([\s\S]*?)<\/x-dc>/i);
    return m ? m[1].trim() : "";
  }
  // skip the import tag itself
  const after = html.indexOf(">", start) + 1;
  return html.slice(after, end).trim();
}

function extractScript(html) {
  const m = html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/i);
  return m ? m[1] : "";
}

/**
 * Very small template expander:
 * - Removes sc-if with hint-placeholder-val="{{false}}" blocks (closed content)
 * - Keeps sc-if hint true / default visible content by stripping tags
 * - For sc-for: leave a marker <!--FOR:list:as--> ... <!--/FOR--> for client,
 *   OR if we can eval renderVals, expand.
 *
 * We'll eval DCLogic by mocking DCLogic class.
 */
function tryGetData(script) {
  if (!script) return null;
  try {
    const code = `
      class DCLogic {
        constructor(p){ this.props = p || {}; this.state = {}; }
        setState(s){ this.state = { ...this.state, ...s }; }
      }
      ${script}
      const c = new Component({});
      return c.renderVals();
    `;
    // eslint-disable-next-line no-new-func
    return new Function(code)();
  } catch (e) {
    return { __error: String(e.message || e) };
  }
}

function getByPath(obj, pathStr) {
  return pathStr.split(".").reduce((a, k) => (a == null ? a : a[k]), obj);
}

function expandTemplates(body, data) {
  if (!data || data.__error) {
    // strip sc tags, leave placeholders empty
    return body
      .replace(/<sc-for[^>]*>[\s\S]*?<\/sc-for>/gi, "")
      .replace(/<sc-if[^>]*>[\s\S]*?<\/sc-if>/gi, "")
      .replace(/\{\{[^}]+\}\}/g, "");
  }

  let out = body;

  // Expand sc-for innermost-first by repeating until none left
  for (let guard = 0; guard < 50; guard++) {
    const m = out.match(/<sc-for\s+list="\{\{(\w+(?:\.\w+)*)\}\}"\s+as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/i);
    if (!m) break;
    const [full, listPath, asName, inner] = m;
    const list = getByPath(data, listPath) || [];
    const rendered = (Array.isArray(list) ? list : []).map((item) => {
      let chunk = inner;
      // nested sc-for handled in later passes; first replace {{as.field}}
      chunk = chunk.replace(new RegExp(`\\{\\{${asName}\\.(\\w+)\\}\\}`, "g"), (_, f) => {
        const v = item?.[f];
        return v == null ? "" : String(v);
      });
      chunk = chunk.replace(new RegExp(`\\{\\{${asName}\\}\\}`, "g"), () =>
        item == null ? "" : typeof item === "object" ? "" : String(item)
      );
      return chunk;
    }).join("");
    out = out.replace(full, rendered);
  }

  // sc-if: use value
  for (let guard = 0; guard < 30; guard++) {
    const m = out.match(/<sc-if\s+value="\{\{(\w+(?:\.\w+)*)\}\}"[^>]*>([\s\S]*?)<\/sc-if>/i);
    if (!m) break;
    const [full, pathStr, inner] = m;
    const val = getByPath(data, pathStr);
    out = out.replace(full, val ? inner : "");
  }

  // remaining {{paths}} — skip functions
  out = out.replace(/\{\{(\w+(?:\.\w+)*)\}\}/g, (_, p) => {
    const v = getByPath(data, p);
    if (typeof v === "function" || v == null || typeof v === "object") return "";
    return String(v);
  });

  // strip event handler attrs that won't work in static HTML
  out = out.replace(/\s+on[A-Z][a-zA-Z]+="\{\{[^"]*\}\}"/g, "");
  out = out.replace(/\s+on[A-Za-z]+="[^"]*"/g, "");

  // leftover sc-if with literal true/false after expansion
  out = out.replace(/<sc-if\s+value="true"[^>]*>([\s\S]*?)<\/sc-if>/gi, "$1");
  out = out.replace(/<sc-if\s+value="false"[^>]*>[\s\S]*?<\/sc-if>/gi, "");
  out = out.replace(/<\/?sc-if[^>]*>/gi, "");
  out = out.replace(/<\/?sc-for[^>]*>/gi, "");
  out = out.replace(/<\/?dc-import[^>]*>/gi, "");

  return out;
}

function writePage(file, route) {
  const html = fs.readFileSync(path.join(SRC, file), "utf8");
  const { title, desc } = extractMeta(html);
  let body = extractBody(html);
  body = rewrite(body);
  const script = extractScript(html);
  const data = tryGetData(script);
  if (data?.__error) {
    console.warn("data fail", file, data.__error);
  }
  body = expandTemplates(body, data);
  body = rewrite(body); // again after expansion may add City- links from data

  const dir = path.join(APP, route);
  fs.mkdirSync(dir, { recursive: true });

  // Keep large hand-written PageClients that don't rely on broken *Content.tsx
  const pageClientPath = path.join(dir, "PageClient.tsx");
  let keepHandWritten = false;
  if (fs.existsSync(pageClientPath)) {
    const pc = fs.readFileSync(pageClientPath, "utf8");
    const size = fs.statSync(pageClientPath).size;
    if (size > 10000 && !/Content from \"\.\//.test(pc) && !/import .*Content from/.test(pc)) {
      keepHandWritten = true;
    }
  }

  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) continue;
    if (f.endsWith("Content.tsx") || f.endsWith("_dc_script.js.txt")) {
      try {
        fs.unlinkSync(full);
      } catch {}
    }
    if (!keepHandWritten && (f === "PageClient.tsx" || f === "data.ts")) {
      try {
        fs.unlinkSync(full);
      } catch {}
    }
  }

  if (keepHandWritten) {
    // Ensure page.tsx uses PageClient
    const page = `import type { Metadata } from "next";
import PageClient from "./PageClient";

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(desc)},
  alternates: { canonical: ${JSON.stringify("/" + route)} },
};

export default function Page() {
  return <PageClient />;
}
`;
    fs.writeFileSync(path.join(dir, "page.tsx"), page);
    console.log("keep-handwritten", route);
    return;
  }

  const htmlModule = `const html = ${JSON.stringify(body)};\nexport default html;\n`;
  fs.writeFileSync(path.join(dir, "body-html.ts"), htmlModule);
  // remove legacy name if present
  try {
    fs.unlinkSync(path.join(dir, "body.html.ts"));
  } catch {}

  const page = `import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(desc)},
  alternates: { canonical: ${JSON.stringify("/" + route)} },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
`;
  fs.writeFileSync(path.join(dir, "page.tsx"), page);
  console.log("ok", route);
}

// HtmlBody component
fs.mkdirSync(path.join(ROOT, "components"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "components", "HtmlBody.tsx"),
  `"use client";

import { useEffect, useRef } from "react";

/** Renders faithful HTML from the Design Canvas export (links/assets already rewritten). */
export default function HtmlBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure internal <a href="/..."> work with soft nav via click capture optional;
    // default full navigation is fine for fidelity.
  }, [html]);

  return (
    <div
      ref={ref}
      className="cb-legacy"
      style={{ fontFamily: "Montserrat, system-ui, sans-serif", color: "#2b2b2b" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
`
);

for (const [file, route] of Object.entries(ROUTE)) {
  writePage(file, route);
}
console.log("all done");
