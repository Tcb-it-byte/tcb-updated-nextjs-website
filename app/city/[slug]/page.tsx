import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CitySlugPage from "@/components/CitySlugPage";
import { CITIES, getCity } from "@/lib/cities";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title: `Roofing, Siding & Windows Contractor in ${city.name}, TX`,
    description: `Trusted roofing, siding, window, and gutter contractor in ${city.name}, TX. Certified GAF & Owens Corning installers offering free estimates and a 50-year workmanship warranty.`,
    alternates: { canonical: `/city/${slug}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  return <CitySlugPage city={city} />;
}