import type { Metadata } from "next";
import CalculatorPage from "@/components/CalculatorPage";

export const metadata: Metadata = {
  title: "Instant Roof, Siding & Window Cost Calculator | Greater Houston",
  description:
    "Estimate your project price range in seconds with our free online roofing, siding, and window cost calculator for Greater Houston homeowners.",
  alternates: { canonical: "/calculator" },
};

export default function Page() {
  return <CalculatorPage />;
}
