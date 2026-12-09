import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Fast Roof Repair in Greater Houston, TX | Leak & Storm Damage",
  description: "Reliable roof leak repair and storm damage restoration across Greater Houston. Fast inspections, honest pricing, and lasting workmanship guaranteed.",
  alternates: { canonical: "/roofing/repair" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
