import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Seamless Gutter Installation in Greater Houston, TX | Gutter Guards",
  description: "Protect your foundation and roofline with custom seamless gutters and leaf guards in Greater Houston. Built to handle heavy Gulf Coast rainfall.",
  alternates: { canonical: "/gutters" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
