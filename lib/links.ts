/** Map legacy .html filenames to clean Next.js routes. */

const MAP: Record<string, string> = {
  "index.html": "/",
  "Main.dc.html": "/",
  "Roofing.html": "/roofing",
  "RoofRepair.html": "/roofing/repair",
  "RoofReplacement.html": "/roofing/replacement",
  "RoofInspection.html": "/roofing/inspection",
  "Asphalt.html": "/roofing/asphalt",
  "MetalRoofing.html": "/roofing/metal",
  "ClayTileRoofing.html": "/roofing/clay-tile",
  "SolarRoofing.html": "/roofing/solar",
  "Siding.html": "/siding",
  "SidingInspection.html": "/siding/inspection",
  "VinylSiding.html": "/siding/vinyl",
  "FiberCementSiding.html": "/siding/fiber-cement",
  "CompositeSiding.html": "/siding/composite",
  "Windows.html": "/windows",
  "WindowInspection.html": "/windows/inspection",
  "Gutters.html": "/gutters",
  "Doors.html": "/doors",
  "Calculator.html": "/calculator",
  "Financing.html": "/financing",
  "Estimate.html": "/estimate",
  "Gallery.html": "/gallery",
  "CustomerService.html": "/customer-service",
  "Warranty.html": "/warranty",
  "Licensing.html": "/licensing",
  "Blog.html": "/blog",
  "PrivacyPolicy.html": "/privacy-policy",
  "ServiceAreas.html": "/service-areas",
  "City.html": "/city",
  "CityService.html": "/city/service",
};

for (const slug of [
  "houston",
  "katy",
  "sugar-land",
  "pearland",
  "cypress",
  "spring",
  "the-woodlands",
  "tomball",
  "missouri-city",
  "richmond",
  "fulshear",
  "humble",
  "kingwood",
  "league-city",
  "friendswood",
  "bellaire",
  "pasadena",
]) {
  MAP[`City-${slug}.html`] = `/city/${slug}`;
}

/** Rewrite a legacy href (or path) to a clean route. External URLs unchanged. */
export function href(raw: string): string {
  if (!raw) return raw;
  if (
    raw.startsWith("http://") ||
    raw.startsWith("https://") ||
    raw.startsWith("tel:") ||
    raw.startsWith("mailto:") ||
    raw.startsWith("wa.me") ||
    raw.startsWith("#")
  ) {
    return raw;
  }
  const cleaned = raw.replace(/^\.\//, "").split("#")[0].split("?")[0];
  const hash = raw.includes("#") ? "#" + raw.split("#").slice(1).join("#") : "";
  const query = raw.includes("?") && !raw.includes("#")
    ? "?" + raw.split("?")[1]
    : raw.includes("?")
      ? ""
      : "";
  if (MAP[cleaned]) return MAP[cleaned] + hash + query;
  // City-*.html fallback
  const cityMatch = cleaned.match(/^City-(.+)\.html$/i);
  if (cityMatch) return `/city/${cityMatch[1]}` + hash;
  if (cleaned.endsWith(".html")) {
    const base = cleaned.replace(/\.html$/i, "");
    return "/" + base.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase() + hash;
  }
  return raw;
}

export function asset(path: string): string {
  if (!path) return path;
  return path.replace(/^\.\//, "/").replace(/^assets\//, "/assets/");
}
