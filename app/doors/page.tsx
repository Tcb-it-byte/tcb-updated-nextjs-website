import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Exterior Entry & Patio Doors in Greater Houston, TX",
  description: "Boost security, efficiency, and curb appeal with custom front entry, fiberglass, and sliding patio doors installed across Greater Houston.",
  alternates: { canonical: "/doors" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
