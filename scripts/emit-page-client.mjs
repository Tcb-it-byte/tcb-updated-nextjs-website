import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(__dirname, "../app");

const ROUTES = ["roofing", "siding", "windows", "gutters", "doors"];

for (const route of ROUTES) {
  let jsx = fs.readFileSync(path.join(APP, route, "_generated_jsx.txt"), "utf8");
  // Fix broken styles from {{ eater
  jsx = jsx.replace(/style=\{([a-zA-Z])/g, "style={{$1");
  jsx = jsx.replace(/style=\{\{([^}]+)\}([^}])/g, (m, a, b) => {
    if (b === "}") return m;
    return `style={{${a}}}${b}`;
  });
  // Fix attribute templates href="{p.href}" -> href={p.hrefRoute}
  jsx = jsx.replace(/href="\{(\w+\.\w+)\}"/g, "href={$1}");
  jsx = jsx.replace(/src="\{(\w+\.\w+)\}"/g, "src={$1}");
  jsx = jsx.replace(/target="\{(\w+\.\w+)\}"/g, "target={$1}");
  jsx = jsx.replace(/aria-label="\{(\w+)\} star/g, "aria-label={`${$1} star");
  jsx = jsx.replace(/gridColumn: "\{\{s\.span\}"\}/g, "gridColumn: s.span");
  // Broken asset urls
  jsx = jsx.replace(
    /#\w+\s+url\(\$\{asset\('\.\/assets\/([^']+)\)\s+([^"]*)"?\}/g,
    "`#2a2a2a url(${asset('./assets/$1')}) $2`"
  );
  jsx = jsx.replace(
    /background: "#2a2a2a url\(\$\{asset\('\.\/assets\/([^']+)\)\s+([^"]*)"\}/g,
    "background: `#2a2a2a url(${asset('./assets/$1')}) $2`"
  );
  // Simpler broken pattern from fixAssetsInJsx
  jsx = jsx.replace(
    /url\(\$\{asset\('\.\/assets\/([a-f0-9]+\.jpg)\)\s+([^"]+)/g,
    "url(${asset('./assets/$1')}) $2"
  );

  const dataPath = path.join(APP, route, "_dc_data.ts");
  if (!fs.existsSync(dataPath)) {
    console.log("skip", route, "no data");
    continue;
  }

  const client = `"use client";

import Link from "next/link";
import { href, asset } from "@/lib/links";
import { pageData } from "./data";

export default function PageClient() {
  const {
    googleUrl,
    rating,
    proof,
    subs,
    certs,
    materials,
    mfrs,
    projects,
    shown,
    faqs,
    summary,
    towns,
    services,
    signs,
    styles,
    brands,
    colors,
    types,
    benefits,
  } = pageData as any;

  return (
    <div style={{ fontFamily: "Montserrat, system-ui, sans-serif", color: "#2b2b2b", background: "#ffffff" }}>
${jsx}
    </div>
  );
}
`;
  fs.writeFileSync(path.join(APP, route, "PageClient.tsx"), client);
  console.log("wrote PageClient", route);
}