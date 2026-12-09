import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title:
    "Roofing, Siding & Windows Contractor in Greater Houston | The Crescent Builders",
  description:
    "Top-rated residential and commercial exterior remodeling in Greater Houston. GAF Master Elite & Owens Corning Preferred roofing, siding, windows, gutters & doors backed by a 50-year workmanship warranty.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
