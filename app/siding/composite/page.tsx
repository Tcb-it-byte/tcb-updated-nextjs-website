import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Composite Siding Installation in Greater Houston, TX",
  description: "High-strength, impact-resistant composite siding engineered to withstand Gulf Coast storms while delivering authentic wood-grain curb appeal.",
  alternates: { canonical: "/siding/composite" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
