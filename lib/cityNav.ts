import type { City } from "@/lib/cities";

export type CityServiceDef = {
  slug: string;
  name: string;
  sub: { slug: string; name: string }[];
};

export const CITY_SERVICES: CityServiceDef[] = [
  {
    slug: "roofing",
    name: "Roofing",
    sub: [
      { slug: "repair", name: "Roof Repair" },
      { slug: "replacement", name: "Roof Replacement" },
      { slug: "inspections", name: "Roof Inspections" },
    ],
  },
  {
    slug: "siding",
    name: "Siding",
    sub: [{ slug: "inspections", name: "Siding Inspections" }],
  },
  {
    slug: "windows",
    name: "Windows",
    sub: [{ slug: "inspections", name: "Window Inspections" }],
  },
  { slug: "gutters", name: "Gutters", sub: [] },
  { slug: "doors", name: "Doors", sub: [] },
];

export function buildSidebar(city: City, activeSvc: string, activeSub: string) {
  return CITY_SERVICES.map((s) => ({
    label: s.name,
    href: `/city/service#${city.slug}--${s.slug}`,
    cls: s.slug === activeSvc && !activeSub ? "sbl on" : "sbl",
    open: s.slug === activeSvc && s.sub.length > 0,
    subs: s.sub.map((x) => ({
      label: x.name,
      href: `/city/service#${city.slug}--${s.slug}--${x.slug}`,
      cls: s.slug === activeSvc && x.slug === activeSub ? "sbs on" : "sbs",
    })),
  }));
}

export function parseServiceHash(): [citySlug: string, service: string, sub: string] {
  if (typeof window === "undefined") return ["katy", "roofing", "inspections"];
  try {
    const h = (window.location.hash || "").slice(1);
    const parts = h ? h.split("--") : [];
    return [parts[0] || "katy", parts[1] || "roofing", parts[2] || ""];
  } catch {
    return ["katy", "roofing", "inspections"];
  }
}