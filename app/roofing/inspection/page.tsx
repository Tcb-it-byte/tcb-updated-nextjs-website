import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Free Roof Inspection in Greater Houston, TX",
  description: "Schedule a thorough, no-pressure roof inspection in Greater Houston. Detailed photo reports for storm damage, leaks, insurance claims, and preventative maintenance.",
  alternates: { canonical: "/roofing/inspection" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
