import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Solar Roofing & Solar Shingles in Greater Houston, TX",
  description: "Power your home with sleek, storm-rated solar roofing in Greater Houston. Seamless roof and solar integration installed by certified exterior professionals.",
  alternates: { canonical: "/roofing/solar" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
