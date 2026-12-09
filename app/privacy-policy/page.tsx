import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read The Crescent Builders' privacy policy explaining how we protect your personal information when you request an estimate or use our website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
