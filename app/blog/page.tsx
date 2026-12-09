import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Exterior Remodeling & Roofing Tips Blog | Greater Houston",
  description: "Expert advice on roof maintenance, storm preparation, energy-efficient windows, and siding upgrades for Greater Houston homeowners.",
  alternates: { canonical: "/blog" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
