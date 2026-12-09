import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Flexible Home Exterior Financing in Greater Houston, TX",
  description: "Affordable monthly payment plans for your new roof, siding, or windows in Greater Houston. Quick pre-qualification with zero impact on your credit score.",
  alternates: { canonical: "/financing" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
