import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Siding Installation & Replacement in Greater Houston, TX",
  description: "Transform your home's exterior with durable vinyl, fiber cement, and composite siding in Greater Houston. Free estimates and 50-year workmanship warranty.",
  alternates: { canonical: "/siding" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
