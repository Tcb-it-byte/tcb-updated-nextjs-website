import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Greater Houston Service Areas | Katy, Sugar Land, Pearland & More",
  description: "Proudly serving homeowners across Greater Houston including Katy, Sugar Land, Pearland, Cypress, Spring, The Woodlands, Tomball, League City & more.",
  alternates: { canonical: "/service-areas" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
