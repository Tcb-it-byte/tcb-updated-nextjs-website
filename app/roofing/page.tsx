import type { Metadata } from "next";
import PageClient from "./PageClient";

export const metadata: Metadata = {
  title: "Roofing Contractor in Greater Houston, TX | Replacement & Repair",
  description: "Expert residential & commercial roofing in Greater Houston. Roof replacement, repairs, inspections, asphalt, metal, clay tile & solar roofs backed by our 50-year workmanship warranty.",
  alternates: { canonical: "/roofing" },
};

export default function Page() {
  return <PageClient />;
}
