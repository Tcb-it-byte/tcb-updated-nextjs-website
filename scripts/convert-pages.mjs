/**
 * Converts Design Canvas HTML pages into Next.js client page components.
 * Faithful port: keeps markup/styles; rewrites links/assets; expands sc-for via script data where possible.
 */
import fs from "fs";
import path from "path";

const SRC = path.resolve("../_zip_inspect/TheCrescentBuilders-main");
const APP = path.resolve("app");

const ROUTE_MAP = {
  "index.html": { route: "", title: null },
  "Roofing.html": { route: "roofing" },
  "RoofRepair.html": { route: "roofing/repair" },
  "RoofReplacement.html": { route: "roofing/replacement" },
  "RoofInspection.html": { route: "roofing/inspection" },
  "Asphalt.html": { route: "roofing/asphalt" },
  "MetalRoofing.html": { route: "roofing/metal" },
  "ClayTileRoofing.html": { route: "roofing/clay-tile" },
  "SolarRoofing.html": { route: "roofing/solar" },
  "Siding.html": { route: "siding" },
  "SidingInspection.html": { route: "siding/inspection" },
  "VinylSiding.html": { route: "siding/vinyl" },
  "FiberCementSiding.html": { route: "siding/fiber-cement" },
  "CompositeSiding.html": { route: "siding/composite" },
  "Windows.html": { route: "windows" },
  "WindowInspection.html": { route: "windows/inspection" },
  "Gutters.html": { route: "gutters" },
  "Doors.html": { route: "doors" },
  "Calculator.html": { route: "calculator" },
  "Financing.html": { route: "financing" },
  "Estimate.html": { route: "estimate" },
  "Gallery.html": { route: "gallery" },
  "CustomerService.html": { route: "customer-service" },
  "Warranty.html": { route: "warranty" },
  "Licensing.html": { route: "licensing" },
  "Blog.html": { route: "blog" },
  "PrivacyPolicy.html": { route: "privacy-policy" },
  "ServiceAreas.html": { route: "service-areas" },
  "City.html": { route: "city" },
  "CityService.html": { route: "city/service" },
};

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

function htmlToJsx(html) {
  let s = html;
  // remove header/footer imports
  s = s.replace(/<dc-import[^>]*><\/dc-import>/g, "");
  // void tags
  s = s.replace(/\s*\/>/g, " />");
  s = s.replace(/<(img|input|br|hr|meta|link|source|area|col|embed|track|wbr)([^>]*?)(?<!\/)>/gi, "<$1$2 />");
  // attributes
  s = s.replace(/\sclass=/g, " className=");
  s = s.replace(/\sfor=/g, " htmlFor=");
  s = s.replace(/\sstroke-width=/g, " strokeWidth=");
  s = s.replace(/\sstroke-linecap=/g, " strokeLinecap=");
  s = s.replace(/\sstroke-linejoin=/g, " strokeLinejoin=");
  s = s.replace(/\sfill-rule=/g, " fillRule=");
  s = s.replace(/\sclip-rule=/g, " clipRule=");
  s = s.replace(/\sclip-path=/g, " clipPath=");
  s = s.replace(/\sfont-weight=/g, " fontWeight=");
  s = s.replace(/\stabindex=/g, " tabIndex=");
  s = s.replace(/\sreadonly=/g, " readOnly=");
  s = s.replace(/\smaxlength=/g, " maxLength=");
  s = s.replace(/\sminlength=/g, " minLength=");
  s = s.replace(/\sautocomplete=/g, " autoComplete=");
  s = s.replace(/\sautofocus=/g, " autoFocus=");
  s = s.replace(/\scrossorigin=/g, " crossOrigin=");
  s = s.replace(/\sallowfullscreen=/gi, " allowFullScreen=");
  s = s.replace(/\sframeborder=/g, " frameBorder=");
  s = s.replace(/\smarginheight=/g, " marginHeight=");
  s = s.replace(/\smarginwidth=/g, " marginWidth=");
  s = s.replace(/\scellpadding=/g, " cellPadding=");
  s = s.replace(/\scellspacing=/g, " cellSpacing=");
  s = s.replace(/\scolspan=/g, " colSpan=");
  s = s.replace(/\srowspan=/g, " rowSpan=");
  s = s.replace(/\saria-label=/g, " aria-label=");
  // style strings stay as style={{...}} — convert style="a: b; c: d"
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
        // numeric px without unit stay as string if has unit or %
        if (/^-?\d+(\.\d+)?$/.test(val) && !["opacity", "zIndex", "fontWeight", "lineHeight", "flex", "flexGrow", "flexShrink", "order"].includes(key)) {
          // keep unitless numbers for known numeric props; others as string if needed
        }
        if (val.includes("'") || val.includes('"') || /[^0-9.\-eE]/.test(val) || key === "fontFamily" || key === "content") {
          val = JSON.stringify(val.replace(/&amp;/g, "&").replace(/&quot;/g, '"'));
        } else if (val === "") {
          val = '""';
        }
        return `${key}: ${val}`;
      })
      .filter(Boolean)
      .join(", ");
    return `style={{${obj}}}`;
  });
  // comments
  s = s.replace(/<!--([\s\S]*?)-->/g, "{/*$1*/}");
  // amp entities in text already fine; fix & in JSX text sometimes
  for (const [re, rep] of LINK_REWRITES) s = s.replace(re, rep);
  // self-close already done; fix boolean attrs
  s = s.replace(/\s(disabled|checked|selected|readOnly|required|multiple|autoFocus|allowFullScreen)="[^"]*"/g, " $1");
  s = s.replace(/\s(disabled|checked|selected|readOnly|required|multiple|autoFocus|allowFullScreen)=\{true\}/g, " $1");
  return s;
}

function extractMeta(html) {
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "";
  const desc = (html.match(/name="description"\s+content="([^"]*)"/i) || [])[1] || "";
  const canonical = (html.match(/rel="canonical"\s+href="([^"]*)"/i) || [])[1] || "";
  return { title, desc, canonical };
}

function extractBody(html) {
  const start = html.indexOf('<dc-import name="Header"');
  const end = html.indexOf('<dc-import name="Footer"');
  if (start < 0 || end < 0) {
    // try without imports - content between x-dc helmet and script
    const m = html.match(/<\/helmet>([\s\S]*?)<\/x-dc>/i);
    return m ? m[1] : "";
  }
  // skip header import line
  let body = html.slice(start, end);
  body = body.replace(/<dc-import name="Header"[^>]*><\/dc-import>\s*/i, "");
  // unwrap outer div if present starting after import
  return body;
}

function extractScript(html) {
  const m = html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/i);
  return m ? m[1].trim() : "";
}

function writePage(file, meta) {
  const html = fs.readFileSync(path.join(SRC, file), "utf8");
  const { title, desc } = extractMeta(html);
  let body = extractBody(html);
  // drop wrapping empty leftover
  body = body.trim();
  // If body starts with wrapping div that includes only content, keep it
  let jsx = htmlToJsx(body);

  // Replace simple sc-if / sc-for with comments for manual pages that need data —
  // For static-ish pages we leave markers; interactive pages handled separately.
  // Convert sc-for of towns that are just text lists later in specialized components.

  // Replace {{simple}} placeholders that appear as static from hint — leave as {data.x} for client wrappers
  // For fully static conversion of pages without complex loops, strip sc-for by reading script.

  const route = meta.route;
  const dir = path.join(APP, route);
  fs.mkdirSync(dir, { recursive: true });

  // Client content component + thin page.tsx with metadata
  const compName =
    (route || "home")
      .split("/")
      .map((p) => p.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase()))
      .join("") + "Content";

  // Heuristic: if page has sc-for or {{, write as client component needing DATA
  const needsClient = /sc-for|sc-if|\{\{/.test(body);

  if (needsClient) {
    // Keep raw markers converted to JSX expressions that read from `data`
    jsx = jsx
      .replace(/\{\{(\w+(?:\.\w+)*)\}\}/g, "{data.$1}")
      .replace(
        /<sc-for\s+list="\{data\.(\w+)\}"\s+as="(\w+)"[^>]*>/g,
        "{(data.$1 || []).map(($2, __i) => (\n<span key={__i}>"
      )
      .replace(/<\/sc-for>/g, "</span>\n))}")
      .replace(
        /<sc-if\s+value="\{data\.(\w+)\}"[^>]*>/g,
        "{data.$1 ? (<>"
      )
      .replace(/<\/sc-if>/g, "</>) : null}");

    // onClick="{{foo}}" -> onClick={data.foo} etc.
    jsx = jsx
      .replace(/onClick="\{data\.([^"]+)\}"/g, "onClick={data.$1}")
      .replace(/onInput="\{data\.([^"]+)\}"/g, "onInput={data.$1}")
      .replace(/onChange="\{data\.([^"]+)\}"/g, "onChange={data.$1}")
      .replace(/onMouseEnter="\{data\.([^"]+)\}"/g, "onMouseEnter={data.$1}")
      .replace(/onMouseLeave="\{data\.([^"]+)\}"/g, "onMouseLeave={data.$1}")
      .replace(/onFocus="\{data\.([^"]+)\}"/g, "onFocus={data.$1}")
      .replace(/onBlur="\{data\.([^"]+)\}"/g, "onBlur={data.$1}")
      .replace(/value="\{data\.([^"]+)\}"/g, "value={data.$1}")
      .replace(/disabled="\{data\.([^"]+)\}"/g, "disabled={!!data.$1}")
      .replace(/aria-expanded="\{data\.([^"]+)\}"/g, "aria-expanded={!!data.$1}")
      .replace(/aria-pressed="\{data\.([^"]+)\}"/g, "aria-pressed={!!data.$1}")
      .replace(/aria-label="\{data\.([^"]+)\}"/g, "aria-label={data.$1}")
      .replace(/target="\{data\.([^"]+)\}"/g, "target={data.$1}")
      .replace(/href="\{data\.([^"]+)\}"/g, "href={data.$1}")
      .replace(/src="\{data\.([^"]+)\}"/g, "src={data.$1}")
      .replace(/className="\{data\.([^"]+)\}"/g, "className={data.$1}");

    const script = extractScript(html);
    const contentPath = path.join(dir, `${compName}.tsx`);
    const pagePath = path.join(dir, "page.tsx");

    // For most pages we embed a usePageData hook file generated from script — too heavy.
    // Instead write Content that accepts `data` and a PageClient that holds state from ported script.
    fs.writeFileSync(
      contentPath,
      `"use client";\n\n/* Auto-converted markup from ${file}. Wire data via parent. */\nexport default function ${compName}({ data }: { data: any }) {\n  return (\n    <>\n${jsx}\n    </>\n  );\n}\n`
    );

    fs.writeFileSync(
      pagePath,
      `import type { Metadata } from "next";\nimport PageClient from "./PageClient";\n\nexport const metadata: Metadata = {\n  title: ${JSON.stringify(title.replace(/ \| The Crescent Builders$/, ""))},\n  description: ${JSON.stringify(desc)},\n  alternates: { canonical: ${JSON.stringify("/" + route)} },\n};\n\nexport default function Page() {\n  return <PageClient />;\n}\n`
    );

    // stub PageClient if missing
    const clientPath = path.join(dir, "PageClient.tsx");
    if (!fs.existsSync(clientPath)) {
      fs.writeFileSync(
        clientPath,
        `"use client";\n\nimport ${compName} from "./${compName}";\n\n/** TODO: port DCLogic from ${file} */\nexport default function PageClient() {\n  const data: any = {};\n  return <${compName} data={data} />;\n}\n`
      );
    }

    // save extracted script for manual porting
    fs.writeFileSync(path.join(dir, "_dc_script.js.txt"), script);
    console.log("client stub:", route || "/");
  } else {
    const pagePath = path.join(dir, "page.tsx");
    fs.writeFileSync(
      pagePath,
      `import type { Metadata } from "next";\nimport Link from "next/link";\n\nexport const metadata: Metadata = {\n  title: ${JSON.stringify(title.replace(/ \| The Crescent Builders$/, ""))},\n  description: ${JSON.stringify(desc)},\n  alternates: { canonical: ${JSON.stringify("/" + route)} },\n};\n\nexport default function Page() {\n  return (\n    <>\n${jsx}\n    </>\n  );\n}\n`
    );
    console.log("static:", route || "/");
  }
}

// Only convert non-city, non-header/footer pages via this script as stubs;
// city pages handled by dedicated dynamic route.
for (const [file, meta] of Object.entries(ROUTE_MAP)) {
  if (file === "index.html") continue; // home written carefully
  if (file.startsWith("City-")) continue;
  try {
    writePage(file, meta);
  } catch (e) {
    console.error("FAIL", file, e.message);
  }
}

console.log("done");
