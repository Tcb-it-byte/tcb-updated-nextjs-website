import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Fiber Cement Siding Installation in Greater Houston, TX | James Hardie",
  description: "Fire-resistant, moisture-proof fiber cement siding built for Houston's heat and humidity. Expert installation backed by our 50-year workmanship warranty.",
  alternates: { canonical: "/siding/fiber-cement" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
