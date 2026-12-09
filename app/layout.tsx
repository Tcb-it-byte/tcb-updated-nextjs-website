import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://crescentbuilders.co"),
  title: {
    default:
      "Roofing, Siding & Windows Contractor in Greater Houston | The Crescent Builders",
    template: "%s | The Crescent Builders",
  },
  description:
    "Top-rated residential and commercial exterior remodeling in Greater Houston. GAF Master Elite & Owens Corning Preferred roofing, siding, windows, gutters & doors backed by a 50-year workmanship warranty.",
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/favicon.png",
  },
};

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "The Crescent Builders",
  url: "https://crescentbuilders.co",
  telephone: "+1-832-732-1212",
  priceRange: "-AutoSize",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1737 Stebbins Dr #230A",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77043",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.7963,
    longitude: -95.5453,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: [
    "Houston, TX",
    "Katy, TX",
    "Sugar Land, TX",
    "Pearland, TX",
    "Cypress, TX",
    "Spring, TX",
    "The Woodlands, TX",
    "Tomball, TX",
    "League City, TX",
    "Friendswood, TX",
    "Bellaire, TX",
    "Fulshear, TX",
    "Humble, TX",
    "Kingwood, TX",
    "Missouri City, TX",
    "Pasadena, TX",
    "Richmond, TX",
  ],
  knowsAbout: [
    "Roof Replacement",
    "Roof Repair",
    "Roof Inspection",
    "Asphalt Shingle Roofing",
    "Metal Roofing",
    "Clay Tile Roofing",
    "Solar Roofing",
    "Siding Installation",
    "Fiber Cement Siding",
    "Replacement Windows",
    "Seamless Gutters",
    "Exterior Doors",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }}
        />
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="afterInteractive"
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
