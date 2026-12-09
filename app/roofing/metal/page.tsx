import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Metal Roofing Installation in Greater Houston, TX | Standing Seam",
  description: "Energy-efficient, hurricane-rated standing seam and metal roofing systems in Greater Houston. Built to last decades with a 50-year workmanship warranty.",
  alternates: { canonical: "/roofing/metal" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
