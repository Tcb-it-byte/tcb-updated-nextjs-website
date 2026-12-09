import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Clay Tile Roofing in Greater Houston, TX | Installation & Repair",
  description: "Timeless, heat-resistant clay and concrete tile roofing installed by Greater Houston specialists. Superior curb appeal and long-term storm protection.",
  alternates: { canonical: "/roofing/clay-tile" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
