import type { Metadata } from "next";
import EstimateForm from "@/components/EstimateForm";

export const metadata: Metadata = {
  title: "Get A Free Inspection & Estimate | The Crescent Builders",
  description:
    "Request a free inspection and no-obligation estimate for roofing, siding, windows, gutters and doors in Greater Houston.",
  alternates: { canonical: "/estimate" },
};

export default function Page() {
  return <EstimateForm />;
}
