/**
 * Fixes auto-converted Content TSX and generates PageClient from _dc_script.js.txt
 * for the 12 service sub-pages requested in the port batch.
 */
import fs from "fs";
import path from "path";

const APP = path.resolve("app");

const TARGETS = [
  { route: "roofing/repair", comp: "RoofingRepairContent" },
  { route: "roofing/replacement", comp: "RoofingReplacementContent" },
  { route: "roofing/inspection", comp: "RoofingInspectionContent" },
  { route: "roofing/asphalt", comp: "RoofingAsphaltContent" },
  { route: "roofing/metal", comp: "RoofingMetalContent" },
  { route: "roofing/clay-tile", comp: "RoofingClayTileContent" },
  { route: "roofing/solar", comp: "RoofingSolarContent" },
  { route: "siding/inspection", comp: "SidingInspectionContent" },
  { route: "siding/vinyl", comp: "SidingVinylContent" },
  { route: "siding/fiber-cement", comp: "SidingFiberCementContent" },
  { route: "siding/composite", comp: "SidingCompositeContent" },
  { route: "windows/inspection", comp: "WindowsInspectionContent" },
];

const LOOP_VARS = ["r", "s", "t", "w", "c", "f", "m", "n", "x", "y", "a", "b", "d", "e", "g", "h", "k", "v", "p"];

function fixContent(src) {
  let s = src;
  for (const v of LOOP_VARS) {
    s = s.replaceAll(`{data.${v}.`, `{${v}.`);
    s = s.replaceAll(`data.${v}.`, `${v}.`);
    s = s.replaceAll(`{data.${v}}`, `{${v}}`);
  }
  s = s.replace(/alt="\{(\w+)\.(\w+)\}"/g, "alt={$1.$2}");
  s = s.replace(/gridColumn: "\{(\w+)\.(\w+)\}"/g, "gridColumn: $1.$2");
  s = s.replace(/<path d="\{(\w+)\.(\w+)\}"/g, "<path d={$1.$2}");

  if (!s.includes('import Link from "next/link"')) {
    s = s.replace(
      `"use client";\n\n`,
      `"use client";\n\nimport Link from "next/link";\n\n`
    );
  }

  s = s.replace(
    /<a(\s+[^>]*?)href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (full, pre, h, post, kids) => {
      if (h.startsWith("http")) return full;
      const cls = pre.includes("className=") ? pre : pre;
      return `<Link${cls} href="${h}"${post}>${kids}</Link>`;
    }
  );

  s = s.replace(
    /<a href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (full, h, post, kids) => {
      if (full.includes("<Link")) return full;
      return `<Link href="${h}"${post}>${kids}</Link>`;
    }
  );

  if (!s.includes("Montserrat, system-ui")) {
    s = s.replace(
      /return \(\s*<>\s*/,
      `return (\n    <div style={{ fontFamily: "Montserrat, system-ui, sans-serif", color: "#2b2b2b", background: "#ffffff" }}>\n`
    );
    s = s.replace(/\s*<>\s*;\s*\n\}\s*$/, "\n    </div>\n  );\n}\n");
    s = s.replace(/\s*<\/>\s*\n\s*\);\s*\n\}/, "\n    </div>\n  );\n}");
  }

  // Link for dynamic internal href from mats
  s = s.replace(
    /<a className="mc" href=\{(\w+)\.href\}/g,
    '<Link className="mc" href={$1.href}'
  );
  s = s.replace(/<\/a>(\s*<div className="mc-dark")/g, "</Link>$1");

  return s;
}

function transformAssetPaths(code) {
  return code.replace(/'(\.\/assets\/[^']+)'/g, "asset('$1')").replace(/"(\.\/assets\/[^"]+)"/g, 'asset("$1")');
}

function transformHrefFields(code) {
  return code.replace(/href:\s*'([^']+\.html)'/g, "href: href('$1')");
}

function transformRenderBody(body) {
  let b = body;
  b = b.replace(/const i = this\.state\.i/g, "const i = state.i");
  b = b.replace(/this\.state\.(\w+)/g, "state.$1");
  b = b.replace(
    /\(\)\s*=>\s*this\.setState\(\{\s*i:\s*([^}]+)\s*\}\)/g,
    "() => setI($1)"
  );
  b = transformAssetPaths(b);
  b = transformHrefFields(b);
  return b;
}

function generatePageClient(comp, script) {
  const hasStateI = /this\.state\s*=\s*\{\s*i:\s*0\s*\}/.test(script);
  const bodyMatch = script.match(/renderVals\(\)\s*\{([\s\S]*)\n  \}\s*$/m);
  if (!bodyMatch) throw new Error("no renderVals");
  let renderBody = bodyMatch[1];
  renderBody = transformRenderBody(renderBody);

  const stateBlock = hasStateI
    ? `  const [state, setState] = useState({ i: 0 });\n  const setI = (i: number) => setState({ i });\n`
    : "";

  const deps = hasStateI ? ", [state.i]" : ", []";

  return `"use client";

import { useMemo${hasStateI ? ", useState" : ""} } from "react";
import { href, asset } from "@/lib/links";
import ${comp} from "./${comp}";

export default function PageClient() {
${stateBlock}  const data = useMemo(() => {
${renderBody.trim().split("\n").map((l) => "    " + l).join("\n")}
  }${deps});

  return <${comp} data={data} />;
}
`;
}

for (const { route, comp } of TARGETS) {
  const dir = path.join(APP, route);
  const contentPath = path.join(dir, `${comp}.tsx`);
  const scriptPath = path.join(dir, "_dc_script.js.txt");
  const clientPath = path.join(dir, "PageClient.tsx");

  if (!fs.existsSync(contentPath)) {
    console.error("missing", contentPath);
    continue;
  }
  const fixed = fixContent(fs.readFileSync(contentPath, "utf8"));
  fs.writeFileSync(contentPath, fixed);

  const script = fs.readFileSync(scriptPath, "utf8");
  fs.writeFileSync(clientPath, generatePageClient(comp, script));
  console.log("OK", route);
}

console.log("finish-target-pages done");