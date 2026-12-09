import type { Metadata } from "next";
import CityHubPage from "@/components/CityHubPage";

export const metadata: Metadata = {
  title: "Local Exterior Remodeling & Roofing Services | Greater Houston",
  description:
    "Explore localized roofing, siding, window, and gutter services tailored to your Greater Houston neighborhood by The Crescent Builders.",
  alternates: { canonical: "/city" },
};

export default function Page() {
  return <CityHubPage />;
}
