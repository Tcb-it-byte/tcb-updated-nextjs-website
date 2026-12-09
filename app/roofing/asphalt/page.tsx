import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Asphalt Shingle Roofing in Greater Houston, TX | GAF & Owens Corning",
  description: "Durable, wind-rated architectural asphalt shingle roofs installed by certified Greater Houston roofing contractors. Backed by a 50-year workmanship warranty.",
  alternates: { canonical: "/roofing/asphalt" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
