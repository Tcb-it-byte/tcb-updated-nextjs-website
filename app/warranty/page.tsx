import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "50-Year Workmanship Warranty | Greater Houston Remodeler",
  description: "Every roof, siding, and window installation is protected by our industry-leading 50-year workmanship warranty plus manufacturer coverage.",
  alternates: { canonical: "/warranty" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
