import { asset, href } from "@/lib/links";

const googleUrl =
  "https://www.google.com/maps/search/?api=1&query=The+Crescent+Builders+1737+Stebbins+Dr+Houston+TX";

const reviews = [1, 2, 3, 4].map((n) => ({
  name: "[Customer Name " + n + "]",
  text: "[Real Google review about a Crescent Builders roofing project.]",
}));

export const roofingData = {
  googleUrl,
  rating: "4.9",
  proof: [
    {
      big: "300+",
      small: "Completed Roofing Projects",
      icon: asset("./assets/ded7473930cdf93834e00dd87335a6a0.png"),
      href: href("Gallery.html"),
      target: "_self" as const,
      aria: "View our project gallery",
    },
    {
      big: "4.9 ★",
      small: "200+ Google Reviews",
      icon: asset("./assets/25eddfac849015bff4066f26d8f3b1f5.png"),
      href: googleUrl,
      target: "_blank" as const,
      aria: "Read our Google reviews",
    },
    {
      big: "50-YEAR",
      small: "Workmanship Warranty",
      icon: asset("./assets/fada4cb5dc5e9dbe79158d555a09dc4d.png"),
      href: href("Warranty.html"),
      target: "_self" as const,
      aria: "View our 50-year warranty",
    },
    {
      big: "CERTIFIED",
      small: "Bonded & Insured",
      icon: asset("./assets/20c37188bc3b4485a43236743ffa28b7.png"),
      href: href("Licensing.html"),
      target: "_self" as const,
      aria: "View our certifications",
    },
    {
      big: "SINCE 2025",
      small: "Serving Greater Houston",
      icon: asset("./assets/1f5a80d3f40d767e3f7ad10c3c3b883a.png"),
      href: href("ServiceAreas.html"),
      target: "_self" as const,
      aria: "View our service areas",
    },
  ],
  shown: reviews.slice(0, 2),
  certs: [
    {
      src: asset("./assets/601d7ba661396d371b304d16dd9e78ea.png"),
      alt: "GAF",
      href: "https://www.gaf.com",
      target: "_blank" as const,
    },
    {
      src: asset("./assets/f431c123f0238fa5382dc20dceace406.png"),
      alt: "Owens Corning",
      href: "https://www.owenscorning.com",
      target: "_blank" as const,
    },
    {
      src: asset("./assets/2f11b7c9bf4739420f8d1f853083c940.png"),
      alt: "BBB Accredited Business",
      href: "https://www.bbb.org",
      target: "_blank" as const,
    },
    {
      src: asset("./assets/4de54e804d29cdd20b33e4262a72d36c.png"),
      alt: "Roofing Contractors Association of Texas",
      href: "https://www.rcat.net",
      target: "_blank" as const,
    },
    {
      src: asset("./assets/b4f049987f8c7d074783d8d6a74e4e82.png"),
      alt: "50-Year Warranty",
      href: href("Warranty.html"),
      target: "_self" as const,
    },
  ],
  subs: [
    {
      name: "Roof Repair",
      img: asset("./assets/fa712de2f8387c2aa0c703e84eab950d.jpg"),
      href: href("RoofRepair.html"),
      desc: "Leaks, storm damage, missing shingles and flashing repairs.",
    },
    {
      name: "Roof Replacement",
      img: asset("./assets/5db39748d18d3864614e572fe8fda9cb.jpg"),
      href: href("RoofReplacement.html"),
      desc: "Complete tear-off and new roof system installation.",
    },
    {
      name: "Roof Inspections",
      img: asset("./assets/49f74e80616fbac8943aacf0b7c9de46.jpg"),
      href: href("RoofInspection.html"),
      desc: "Detailed inspections with photos and recommendations.",
    },
    {
      name: "Solar Roofing",
      img: asset("./assets/a86b5b52e50e04f986b2dfa06e52a75a.jpg"),
      href: href("SolarRoofing.html"),
      desc: "Solar panel installation paired with a durable, well-sealed roof.",
    },
  ],
  materials: [
    {
      name: "Asphalt Roofing",
      href: href("Asphalt.html"),
      img: asset("./assets/c30e2b2ad658df3ed6a72590a294cdba.jpg"),
      span: "span 3",
      desc: "The most popular, cost-effective roofing choice.",
    },
    {
      name: "Metal Roofing",
      href: href("MetalRoofing.html"),
      img: asset("./assets/466707f5ff39d70e7e43411205aa2cb2.jpg"),
      span: "span 3",
      desc: "Long-lasting, energy-efficient and storm-resistant.",
    },
    {
      name: "Clay Tile Roofing",
      href: href("ClayTileRoofing.html"),
      img: asset("./assets/2d56d99a028ac4666800918423cd5a6b.jpg"),
      span: "span 3",
      desc: "Classic, long-lasting tiles that resist heat and suit Mediterranean and Spanish-style homes.",
    },
    {
      name: "Flat Roofing",
      href: href("Asphalt.html"),
      img: asset("./assets/6083c7f2d3bbc5c7a45dbf38210f85fb.jpg"),
      span: "span 3",
      desc: "Durable systems for flat and low-slope roofs.",
    },
  ],
  mfrs: [
    {
      logo: "GAF",
      src: asset("./assets/601d7ba661396d371b304d16dd9e78ea.png"),
      title: "GAF Certified Roofing Contractor",
      text: "As a GAF-certified contractor, The Crescent Builders installs GAF roofing systems and shingles on homes across Greater Houston.",
    },
    {
      logo: "Owens Corning",
      src: asset("./assets/f431c123f0238fa5382dc20dceace406.png"),
      title: "Owens Corning Certified Roofing Contractor",
      text: "As an Owens Corning-certified contractor, we install Owens Corning roofing systems built to stand up to Houston heat, wind and heavy rain.",
    },
  ],
  projects: [
    {
      t: "Roof Replacement",
      loc: "[City], TX",
      date: "Apr 2026",
      img: asset("./assets/fb71d0ccfd95c12b3f825de79f061b27.jpg"),
      pos: "center",
    },
    {
      t: "Roof Replacement",
      loc: "[City], TX",
      date: "Feb 2026",
      img: asset("./assets/c0637a1574fc7cde862a601331a177e6.jpg"),
      pos: "center",
    },
    {
      t: "Roof Replacement",
      loc: "[City], TX",
      date: "Dec 2025",
      img: asset("./assets/90861f66e2bc88885539c9f79851f623.jpg"),
      pos: "center",
    },
    {
      t: "Roof Replacement",
      loc: "[City], TX",
      date: "Oct 2025",
      img: asset("./assets/ab6361268ba8f1e8e7eb0ab98dd8e831.jpg"),
      pos: "50% 62%",
    },
  ],
  faqs: [
    {
      q: "How much does a new roof cost in Greater Houston?",
      a: "Most roof replacements in Greater Houston cost between $8,000 and $20,000, depending on your roof’s size, pitch, complexity and the material you choose. Use our roof cost calculator for an instant range, or schedule a free estimate for an exact quote.",
    },
    {
      q: "Should I repair or replace my roof?",
      a: "If the damage is limited to a small area and your roof is still fairly young, a repair is often the smart choice. If your roof is near the end of its lifespan, has widespread damage or keeps leaking, replacement usually saves money in the long run. We’ll give you an honest recommendation after inspecting it.",
    },
    {
      q: "What roofing materials do you install?",
      a: "We install asphalt shingles, metal roofing, clay tile and flat roofing systems, with products from trusted manufacturers like GAF and Owens Corning. We’ll help you choose the best material for your home, budget and Houston’s heat and storms.",
    },
    {
      q: "What does your warranty cover?",
      a: "Every roof we install is backed by our 50-year workmanship warranty, which covers the quality of our installation. Your roofing materials also carry a manufacturer warranty, and we’ll walk you through both before work begins.",
    },
    {
      q: "How long does a roof replacement take?",
      a: "Most residential roof replacements are completed in one to two days, depending on the size of the roof, the material and the weather. Larger or more complex roofs may take a little longer.",
    },
    {
      q: "Do you offer free roof inspections?",
      a: "Yes. We offer free roof inspections and estimates across Greater Houston. We’ll check your roof’s condition, document any damage with photos and explain your options with no pressure.",
    },
  ],
  summary: [
    { k: "Services", v: "Repair, replacement, inspections, solar roofing" },
    { k: "Materials", v: "Asphalt, metal, clay tile, flat" },
    { k: "Manufacturers", v: "GAF, Owens Corning" },
    { k: "Warranty", v: "50-year workmanship warranty" },
    {
      k: "Pricing",
      v: "Most Greater Houston roof replacements cost $8,000 – $20,000, depending on roof size, pitch and material",
    },
    { k: "Free Quotes", v: "Free, no-obligation in-home estimates" },
    { k: "Financing", v: "Easy financing options available with affordable monthly payments" },
    { k: "Reputation", v: "4.9-star rating, 300+ roofing projects" },
  ],
  towns: [
    ["houston", "Houston"],
    ["katy", "Katy"],
    ["sugar-land", "Sugar Land"],
    ["pearland", "Pearland"],
    ["cypress", "Cypress"],
    ["spring", "Spring"],
    ["the-woodlands", "The Woodlands"],
    ["tomball", "Tomball"],
    ["missouri-city", "Missouri City"],
    ["richmond", "Richmond"],
    ["fulshear", "Fulshear"],
    ["league-city", "League City"],
  ].map(([slug, name]) => ({ name, href: href(`City-${slug}.html`) })),
};