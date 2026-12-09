import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Customer Service & 24/7 Support | Greater Houston",
  description: "Need assistance or have questions about your roofing, siding, or window project? Contact The Crescent Builders Greater Houston support team 24/7.",
  alternates: { canonical: "/customer-service" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
