import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Window Inspection in Greater Houston, TX | Draft & Seal Check",
  description: "Identify broken seals, drafts, and water intrusion with a comprehensive window inspection in Greater Houston. Schedule your free assessment today.",
  alternates: { canonical: "/windows/inspection" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
