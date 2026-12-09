import type { City } from "@/lib/cities";
import { CITIES } from "@/lib/cities";
import { asset, href } from "@/lib/links";

export function cityReplace(template: string, cityName: string) {
  return template.replace(/\{city\}/g, cityName);
}

const googleUrl =
  "https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX";

export function getProof() {
  return [
    {
      big: "300+",
      small: "Completed Projects",
      icon: asset("./assets/ded7473930cdf93834e00dd87335a6a0.png"),
      href: href("Gallery.html"),
      target: "_self" as const,
      aria: "View our project gallery",
    },
    {
      big: "4.9 ★",
      small: "200+ Google Reviews",
      icon: asset("./assets/25eddfac849015bff4066f26d8f3b1f5.png"),
      href: googleUrl,
      target: "_blank" as const,
      aria: "Read our Google reviews",
    },
    {
      big: "50-YEAR",
      small: "Workmanship Warranty",
      icon: asset("./assets/fada4cb5dc5e9dbe79158d555a09dc4d.png"),
      href: href("Warranty.html"),
      target: "_self" as const,
      aria: "View our 50-year warranty",
    },
    {
      big: "CERTIFIED",
      small: "Bonded & Insured",
      icon: asset("./assets/20c37188bc3b4485a43236743ffa28b7.png"),
      href: href("Licensing.html"),
      target: "_self" as const,
      aria: "View our certifications",
    },
    {
      big: "SINCE 2025",
      small: "Serving Greater Houston",
      icon: asset("./assets/1f5a80d3f40d767e3f7ad10c3c3b883a.png"),
      href: href("ServiceAreas.html"),
      target: "_self" as const,
      aria: "View our service areas",
    },
  ];
}

const svcSlugHref: Record<string, string> = {
  roofing: "Roofing.html",
  siding: "Siding.html",
  windows: "Windows.html",
  doors: "Doors.html",
  gutters: "Gutters.html",
};

export function getSvcCards(c: City, serviceHub: boolean) {
  const R = (t: string) => cityReplace(t, c.name);
  return (
    [
      {
        name: "Roofing",
        slug: "roofing",
        img: asset("./assets/9e98650f9c221953fa29c1a2ddb66dca.jpg"),
        desc: R("Roof repair, replacement and inspections for {city} homes."),
      },
      {
        name: "Siding",
        slug: "siding",
        img: asset("./assets/c73ccc1956a658edc2acac16f34e1e9d.jpg"),
        desc: R("Vinyl, fiber cement and composite siding installed for {city} weather."),
      },
      {
        name: "Windows",
        slug: "windows",
        img: asset("./assets/655c1aac3e3690f90bac249b5793ab59.jpg"),
        desc: R("Energy-efficient replacement windows for {city} homes."),
      },
      {
        name: "Doors",
        slug: "doors",
        img: asset("./assets/0579ebf62cabf612a8d460d7742cb62a.jpg"),
        desc: R("Entry, patio and storm doors installed to last in {city}."),
      },
      {
        name: "Gutters",
        slug: "gutters",
        img: asset("./assets/65a8c459cb7c88b46e70a176c991e83f.jpg"),
        desc: R("Seamless gutters and guards built for {city} downpours."),
      },
    ] as const
  ).map((s) => ({
    ...s,
    href: serviceHub
      ? `/city/service#${c.slug}--${s.slug}`
      : href(svcSlugHref[s.slug]),
  }));
}

export function getGroups() {
  return [
    {
      t: "Roofing Services",
      links: [
        ["Roof Repair", "RoofRepair.html"],
        ["Roof Replacement", "RoofReplacement.html"],
        ["Roof Inspections", "RoofInspection.html"],
        ["Solar Roofing", "SolarRoofing.html"],
      ],
    },
    {
      t: "Roofing Materials",
      links: [
        ["Asphalt Roofing", "Asphalt.html"],
        ["Metal Roofing", "MetalRoofing.html"],
        ["Clay Tile Roofing", "ClayTileRoofing.html"],
        ["Roof Cost Calculator", "Calculator.html"],
      ],
    },
    {
      t: "Siding",
      links: [
        ["Siding Inspections", "SidingInspection.html"],
        ["Vinyl Siding", "VinylSiding.html"],
        ["Fiber Cement Siding", "FiberCementSiding.html"],
        ["Composite Siding", "CompositeSiding.html"],
      ],
    },
    {
      t: "Windows, Gutters & Doors",
      links: [
        ["Window Replacement", "Windows.html"],
        ["Window Inspections", "WindowInspection.html"],
        ["Seamless Gutters", "Gutters.html"],
        ["Entry, Patio & Storm Doors", "Doors.html"],
      ],
    },
  ].map((g) => ({
    t: g.t,
    links: g.links.map(([name, h]) => ({ name, href: href(h) })),
  }));
}

export function getWay(c: City) {
  const R = (t: string) => cityReplace(t, c.name);
  return [
    {
      t: "Dedicated Local Service",
      pos: "0 0",
      d: R(
        "We serve {city} from our Houston office, with crews who know the area’s neighborhoods, HOAs and building styles."
      ),
    },
    {
      t: "Gulf Coast Expertise",
      pos: "-52px 0",
      d: "Every project is built to handle Houston-area heat, humidity, hail and hurricane-season wind.",
    },
    {
      t: "50-Year Workmanship Warranty",
      pos: "-104px 0",
      d: "Our installations are backed by a 50-year workmanship warranty for long-term peace of mind.",
    },
    {
      t: "Customer Satisfaction Guarantee",
      pos: "-156px 0",
      d: "Clear communication from estimate to cleanup, and if something isn’t right, we make it right.",
    },
  ];
}

export function getCosts(c: City) {
  const R = (t: string) => cityReplace(t, c.name);
  return [
    {
      t: "Roof Cost Calculator",
      href: href("Calculator.html"),
      icon: asset("./assets/169de49c7b9a9f207f8dc64a60b607eb.png"),
      d:
        R("A full roof replacement on an average-sized home in {city} typically costs ") +
        c.roof +
        ". Use our calculator for an instant estimate.",
    },
    {
      t: "Siding Cost Calculator",
      href: href("Calculator.html"),
      icon: asset("./assets/76caef2463f6c503afb4bf4d3043706d.png"),
      d: R("Get a fast siding replacement estimate for your {city} home based on size and material."),
    },
    {
      t: "Window Cost Calculator",
      href: href("Calculator.html"),
      icon: asset("./assets/28dda9b1cffe8ee8220458fb1c3e48f0.png"),
      d: R("Estimate the cost of replacing any number of windows in your {city} home."),
    },
  ];
}

export function getCrumbs(c: City, extra?: { label: string; href: string }[]) {
  return [
    { label: "Home", href: href("index.html") },
    { label: "Service Areas", href: href("ServiceAreas.html") },
    ...(extra || []),
  ];
}

export function mapSrc(c: City) {
  return (
    "https://maps.google.com/maps?q=" + encodeURIComponent(c.name + ", TX") + "&z=12&output=embed"
  );
}

export function nearbySlugs(currentSlug: string, linkMode: "city" | "city-hub" | "city-service") {
  return CITIES.filter((x) => x.slug !== currentSlug).map((x) => ({
    name: x.name,
    href:
      linkMode === "city"
        ? `/city/${x.slug}`
        : linkMode === "city-hub"
          ? `/city#${x.slug}`
          : `/city/${x.slug}`,
  }));
}

export const cityPageStyles = `
body{margin:0}
a{color:#b49609}a:hover{color:#8c7406}
.btn{transition:filter .2s}.btn:hover{filter:brightness(1.18)}
.qcard{transition:border-color .2s,box-shadow .2s,transform .2s}.qcard:hover{border-color:#b49609!important;box-shadow:0 10px 26px rgba(0,0,0,.1);transform:translateY(-2px)}
.ph{background-color:#3d3d3d;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 2px,transparent 2px 16px)}
.tc .tc-dark{opacity:0;transition:opacity .45s ease}
.tc:hover .tc-dark,.tc:focus-visible .tc-dark{opacity:1}
.tc .tc-desc,.hc .hc-txt{display:block;max-height:0;opacity:0;overflow:hidden;transform:translateY(18px);transition:max-height .55s cubic-bezier(.22,.61,.36,1),opacity .4s ease .1s,transform .55s cubic-bezier(.22,.61,.36,1) .05s}
.tc:hover .tc-desc,.tc:focus-visible .tc-desc,.hc:hover .hc-txt,.hc:focus-visible .hc-txt{max-height:240px;opacity:1;transform:none}
.hc .hc-ov{transition:background .45s ease!important}
@media (hover:none) and (pointer:coarse) and (max-width:860px){.tc .tc-desc,.hc .hc-txt{max-height:240px;opacity:1;transform:none}.tc .tc-dark{opacity:1}}
.tcard{transition:background .2s,box-shadow .2s,transform .2s}.tcard:hover,.tcard:focus-visible{background:#faf6e4!important;box-shadow:0 10px 24px rgba(0,0,0,.08);transform:translateY(-2px)}
@media (max-width:860px){.tstrip{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
.cwrap{display:grid;grid-template-columns:280px minmax(0,1fr);align-items:start}
.cside{position:sticky;top:0;align-self:start;background:#1f1f1f;color:#fff;min-height:100vh;box-sizing:border-box}
.sbl{display:flex;justify-content:space-between;align-items:center;padding:14px 22px;color:#e8e8e8;text-decoration:none;font-weight:700;font-size:15px;border-bottom:1px solid #2e2e2e;transition:background .2s,color .2s}
.sbl:hover,.sbl:focus-visible,.sbl.on{background:#2b2b2b;color:#e3d26a}
.sbs{display:block;padding:10px 22px 10px 38px;color:#cfcfcf;text-decoration:none;font-size:14px;font-weight:600;background:#262626;border-bottom:1px solid #2e2e2e}
.sbs:hover,.sbs:focus-visible,.sbs.on{color:#e3d26a}
.crumbs a{color:#8c7406;text-decoration:none;font-weight:600}.crumbs a:hover{text-decoration:underline}
@media (max-width:960px){.cwrap{grid-template-columns:minmax(0,1fr)}.cside{position:static;min-height:0}}
@media (max-width:860px){.sty{flex-direction:column!important}.sty img{width:100%!important;height:200px!important}.g2,.g3,.g4,.g5{grid-template-columns:minmax(0,1fr)!important}.h1{font-size:40px!important}.h2{font-size:30px!important}}
summary{cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}
details[open] .pm{transform:rotate(45deg)}
details[open] > summary.fq{color:#b49609}
`;