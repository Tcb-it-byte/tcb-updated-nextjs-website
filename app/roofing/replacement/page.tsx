import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Roof Replacement in Greater Houston, TX | 50-Year Warranty",
  description: "Upgrade your home with a storm-resistant roof replacement in Greater Houston. Certified GAF & Owens Corning installers offering free inspections and flexible financing.",
  alternates: { canonical: "/roofing/replacement" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
