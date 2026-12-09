import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Project Gallery | Greater Houston Roofing, Siding & Windows",
  description: "Browse completed residential and commercial roofing, siding, window, and door transformations across Greater Houston by The Crescent Builders.",
  alternates: { canonical: "/gallery" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
