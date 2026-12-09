import type { Metadata } from "next";
import CityServicePage from "@/components/CityServicePage";

export const metadata: Metadata = {
  title: "Neighborhood Exterior Remodeling Specialists | Greater Houston",
  description:
    "Certified roofing, siding, and window replacement tailored for Gulf Coast weather across Greater Houston communities.",
  alternates: { canonical: "/city/service" },
};

export default function Page() {
  return <CityServicePage />;
}
