import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Vinyl Siding Installation in Greater Houston, TX | Low-Maintenance",
  description: "Affordable, insulated, low-maintenance vinyl siding in a wide range of colors and styles for Greater Houston homes. Get a free quote today.",
  alternates: { canonical: "/siding/vinyl" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
