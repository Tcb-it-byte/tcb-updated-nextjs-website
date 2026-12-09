import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Replacement Windows in Greater Houston, TX | Energy-Efficient",
  description: "Lower your energy bills with custom, hurricane-rated replacement windows in Greater Houston. Expert installation backed by a 50-year workmanship warranty.",
  alternates: { canonical: "/windows" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
