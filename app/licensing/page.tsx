import type { Metadata } from "next";
import HtmlBody from "@/components/HtmlBody";
import html from "./body-html";

export const metadata: Metadata = {
  title: "Certifications, Licenses & Awards | GAF Master Elite",
  description: "View our BBB Accreditation, GAF Master Elite, GAF President's Club, Owens Corning Preferred Contractor, and RCAT certifications in Greater Houston.",
  alternates: { canonical: "/licensing" },
};

export default function Page() {
  return <HtmlBody html={html} />;
}
