// Ports Roofing, Siding, Windows, Gutters, Doors to app route PageClient + page.tsx
import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "../../_zip_inspect/TheCrescentBuilders-main");
const APP = path.resolve(__dirname, "../app");

const PAGES = [
  {
    file: "Roofing.html",
    route: "roofing",
    client: "RoofingPageClient",
    useStateReview: true,
  },
  { file: "Siding.html", route: "siding", client: "SidingPageClient" },
  { file: "Windows.html", route: "windows", client: "WindowsPageClient" },
  { file: "Gutters.html", route: "gutters", client: "GuttersPageClient" },
  { file: "Doors.html", route: "doors", client: "DoorsPageClient" },
];

const LINK_REWRITES = [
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
  [/href="Warranty\.html"/g, 'href="/warranty"'],
  [/href="Licensing\.html"/g, 'href="/licensing"'],
  [/href="ServiceAreas\.html"/g, 'href="/service-areas"'],
  [/href="City-([a-z0-9-]+)\.html"/g, 'href="/city/$1"'],
  [/src="\.\/assets\//g, 'src="__ASSET__'],
  [/url\(\.\/assets\//g, "url(__ASSET__"],
  [/href="\.\/assets\//g, 'href="__ASSET__'],
];

function htmlToJsx(html) {
  let s = html;
  s = s.replace(/<dc-import[^>]*><\/dc-import>/g, "");
  s = s.replace(/<(img|input|br|hr|meta|link|source|area|col|embed|track|wbr)([^>]*?)(?<!\/)>/gi, "<$1$2 />");
  s = s.replace(/\sclass=/g, " className=");
  s = s.replace(/\sstroke-width=/g, " strokeWidth=");
  s = s.replace(/\stabindex=/g, " tabIndex=");
  s = s.replace(/style="([^"]*)"/g, (_, css) => {
    const obj = css
      .split(";")
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => {
        const i = p.indexOf(":");
        if (i < 0) return null;
        let key = p.slice(0, i).trim();
        let val = p.slice(i + 1).trim();
        key = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        if (key === "float") key = "cssFloat";
        if (
          val.includes("'") ||
          val.includes('"') ||
          /[^0-9.\-eE]/.test(val) ||
          key === "fontFamily" ||
          key === "content" ||
          key === "gridColumn" ||
          key === "gridTemplateColumns" ||
          key === "background" ||
          key === "backgroundPosition" ||
          key === "objectPosition"
        ) {
          val = JSON.stringify(val.replace(/&amp;/g, "&").replace(/&quot;/g, '"'));
        }
        return `${key}: ${val}`;
      })
      .filter(Boolean)
      .join(", ");
    return `style={{${obj}}}`;
  });
  for (const [re, rep] of LINK_REWRITES) s = s.replace(re, rep);
  return s;
}

function extractMeta(html) {
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "";
  const desc = (html.match(/name="description"\s+content="([^"]*)"/i) || [])[1] || "";
  return { title, desc };
}

function extractBody(html) {
  const start = html.indexOf('<dc-import name="Header"');
  const end = html.indexOf('<dc-import name="Footer"');
  let body = html.slice(start, end);
  body = body.replace(/<dc-import name="Header"[^>]*><\/dc-import>\s*/i, "");
  return body.trim();
}

function extractScript(html) {
  const m = html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/i);
  return m ? m[1].trim() : "";
}

function evalDcData(script, useStateReview) {
  const patched = script
    .replace(/class Component extends DCLogic \{[\s\S]*?constructor\(p\)\{[\s\S]*?\}\s*/m, "")
    .replace(/renderVals\(\)\s*\{/, "function getData(props, state) {")
    .replace(/this\.props/g, "props")
    .replace(/this\.state/g, "state")
    .replace(/this\.setState\([^)]*\)/g, "void 0")
    + "\nreturn getData({ googleRating: 4.9, googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX' }, { i: 0 });";

  const sandbox = {
    DCLogic: class {},
    console,
  };
  try {
    return vm.runInNewContext(patched, sandbox);
  } catch (e) {
    console.error("eval failed", e.message);
    return {};
  }
}

function expandTemplates(jsx) {
  let s = jsx;
  // sc-if with s.img
  s = s.replace(
    /<sc-if value="\{\{s\.img\}\}"[^>]*>([\s\S]*?)<\/sc-if>/g,
    "$1"
  );
  // sc-for loops — multiline
  s = s.replace(
    /<sc-for list="\{\{(\w+)\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g,
    (_, list, as, inner) => {
      return `{${list}.map((${as}) => (\n${inner}\n))}`;
    }
  );
  // {{var}} -> {var} or {obj.prop}
  s = s.replace(/\{\{([^}]+)\}\}/g, "{$1}");
  return s;
}

function assetizeData(obj) {
  if (typeof obj === "string") {
    if (obj.startsWith("./assets/")) return { __asset: obj };
    if (obj.startsWith("City-") && obj.endsWith(".html"))
      return { __href: obj };
    if (obj.endsWith(".html")) return { __href: obj };
    return obj;
  }
  if (Array.isArray(obj)) return obj.map(assetizeData);
  if (obj && typeof obj === "object") {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (k === "prev" || k === "next") continue;
      out[k] = assetizeData(v);
    }
    return out;
  }
  return obj;
}

function stringifyData(obj, indent = 2) {
  const pad = " ".repeat(indent);
  if (obj && obj.__asset)
    return `asset(${JSON.stringify(obj.__asset)})`;
  if (obj && obj.__href)
    return `href(${JSON.stringify(obj.__href)})`;
  if (typeof obj === "string")
    return JSON.stringify(obj);
  if (typeof obj === "number" || typeof obj === "boolean") return String(obj);
  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]";
    return `[\n${obj.map((x) => pad + stringifyData(x, indent + 2)).join(",\n")}\n${" ".repeat(indent - 2)}]`;
  }
  if (obj && typeof obj === "object") {
    const entries = Object.entries(obj).map(
      ([k, v]) => `${pad}${k}: ${stringifyData(v, indent + 2)}`
    );
    return `{\n${entries.join(",\n")}\n${" ".repeat(indent - 2)}}`;
  }
  return "undefined";
}

function fixAssetsInJsx(jsx) {
  return jsx
    .replace(/src="__ASSET__/g, 'src={asset("./assets/')
    .replace(/href="__ASSET__/g, 'href={asset("./assets/')
    .replace(/url\(__ASSET__/g, "url(${asset('./assets/")
    .replace(/__ASSET__([a-f0-9]+\.(jpg|png|jpeg))/g, (m, file) => {
      return `\${asset("./assets/${file}")}`;
    });
}

function portPage({ file, route, client, useStateReview }) {
  const html = fs.readFileSync(path.join(SRC, file), "utf8");
  const { title, desc } = extractMeta(html);
  let body = extractBody(html);
  let jsx = htmlToJsx(body);
  jsx = expandTemplates(jsx);
  jsx = fixAssetsInJsx(jsx);

  // Fix dynamic href={s.href} — data still has legacy paths in runtime; use href()
  jsx = jsx.replace(/href=\{s\.href\}/g, "href={href(s.hrefLegacy)}");
  jsx = jsx.replace(/href=\{p\.href\}/g, "href={p.hrefRoute}");
  jsx = jsx.replace(/src=\{s\.img\}/g, "src={s.img}");
  jsx = jsx.replace(/src=\{p\.icon\}/g, "src={p.icon}");
  jsx = jsx.replace(/src=\{c\.src\}/g, "src={c.src}");
  jsx = jsx.replace(/src=\{m\.src\}/g, "src={m.src}");
  jsx = jsx.replace(/src=\{m\.logo\}/g, "src={m.logo}");
  jsx = jsx.replace(/src=\{p\.img\}/g, "src={p.img}");
  jsx = jsx.replace(/target=\{p\.target\}/g, "target={p.target}");

  const script = extractScript(html);
  let rawData = evalDcData(script, useStateReview);
  rawData = JSON.parse(
    JSON.stringify(rawData, (k, v) => {
      if (typeof v === "function") return undefined;
      return v;
    })
  );

  const dir = path.join(APP, route);
  fs.mkdirSync(dir, { recursive: true });

  const pageTitle = title.replace(/ \| The Crescent Builders$/, "");

  fs.writeFileSync(
    path.join(dir, "page.tsx"),
    `import type { Metadata } from "next";
import PageClient from "./PageClient";

export const metadata: Metadata = {
  title: ${JSON.stringify(pageTitle)},
  description: ${JSON.stringify(desc)},
  alternates: { canonical: ${JSON.stringify("/" + route)} },
};

export default function Page() {
  return <PageClient />;
}
`
  );

  fs.writeFileSync(path.join(dir, "_generated_jsx.txt"), jsx);
  fs.writeFileSync(path.join(dir, "_generated_data.json"), JSON.stringify(rawData, null, 2));
  console.log("ported", route, "jsx len", jsx.length, "keys", Object.keys(rawData).join(","));
}

for (const p of PAGES) {
  try {
    portPage(p);
  } catch (e) {
    console.error(p.file, e);
  }
}