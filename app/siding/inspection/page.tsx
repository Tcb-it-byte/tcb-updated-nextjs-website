import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Siding Inspection in Greater Houston, TX | Damage & Moisture Check",
  description: "Professional siding inspections across Greater Houston to catch rot, storm damage, and energy loss early. Book a free, no-obligation inspection today.",
  alternates: { canonical: "/siding/inspection" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
