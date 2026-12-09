import { asset } from "@/lib/links";

export function buildHistoryChart() {
  const asphalt = [
    2.1, 2.15, 2.05, 1.95, 2.0, 2.0, 2.02, 2.02, 1.98, 2.0, 1.95, 2.05, 2.05, 2.02, 2.02, 2.0, 2.1,
    2.2, 2.25, 2.3, 2.35, 2.6, 2.9, 3.0, 3.6, 4.5, 4.55, 4.7, 4.65, 4.8, 4.7, 4.7, 4.65, 4.65, 4.9,
    5.1, 5.2, 5.8, 6.9, 7.1, 7.35, 7.45, 7.6,
  ];
  const metal = [
    4.3, 4.35, 4.2, 4.0, 4.05, 4.05, 4.05, 4.1, 4.05, 4.05, 4.0, 4.15, 4.15, 4.1, 4.1, 4.1, 4.3, 4.4,
    4.55, 4.7, 4.75, 5.35, 5.85, 6.0, 7.4, 9.1, 9.15, 9.45, 9.3, 9.65, 9.4, 9.4, 9.35, 9.3, 9.85,
    10.25, 10.5, 11.65, 13.75, 14.25, 14.7, 14.95, 15.15,
  ];
  const years = Array.from({ length: 43 }, (_, n) => 1984 + n);
  const X = (k: number) => 60 + k * (925 / 42);
  const Y = (v: number) => 290 - v * (270 / 16);
  const pts = (arr: number[]) =>
    arr.map((v, k) => `${X(k).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const dots = (arr: number[], nm: string) =>
    arr.map((v, k) => ({
      x: X(k).toFixed(1),
      y: Y(v).toFixed(1),
      tip: `${nm} ${years[k]}: $${v.toFixed(2)}/sq ft`,
    }));
  return {
    asphaltPts: pts(asphalt),
    metalPts: pts(metal),
    asphaltDots: dots(asphalt, "Asphalt"),
    metalDots: dots(metal, "Metal"),
    yTicks: [0, 2, 4, 6, 8, 10, 12, 14, 16].map((v) => ({
      y: Y(v).toFixed(1),
      ty: (Y(v) + 4).toFixed(1),
      label: `$${v}`,
    })),
    xTicks: [1984, 1992, 2001, 2009, 2018, 2026].map((yr) => ({
      x: X(yr - 1984).toFixed(1),
      label: String(yr),
    })),
  };
}

export const calculatorStatic = {
  factors: [
    {
      t: "Size of your roof",
      icon: asset("./assets/169de49c7b9a9f207f8dc64a60b607eb.png"),
    },
    {
      t: "Slope of your roof",
      icon: asset("./assets/28dda9b1cffe8ee8220458fb1c3e48f0.png"),
    },
    {
      t: "Time of year or season work is performed",
      icon: asset("./assets/3f0ec9ee17164616f3dcc9e0167dec9f.png"),
    },
    {
      t: "Type of roof",
      icon: asset("./assets/76caef2463f6c503afb4bf4d3043706d.png"),
    },
  ],
  cityCols: [
    {
      rows: [
        { city: "Houston, TX", range: "$7,440 – $18,320" },
        { city: "Katy, TX", range: "$10,120 – $19,280" },
        { city: "Sugar Land, TX", range: "$10,055 – $19,157" },
        { city: "Pearland, TX", range: "$7,054 – $17,369" },
        { city: "Cypress, TX", range: "$9,958 – $18,973" },
        { city: "The Woodlands, TX", range: "$15,201 – $32,092" },
        { city: "Spring, TX", range: "$7,440 – $18,320" },
        { city: "Missouri City, TX", range: "$10,055 – $19,157" },
        { city: "Bellaire, TX", range: "$15,201 – $32,092" },
      ],
    },
    {
      rows: [
        { city: "Tomball, TX", range: "$8,153 – $33,665" },
        { city: "Humble, TX", range: "$7,405 – $30,578" },
        { city: "Pasadena, TX", range: "$6,910 – $28,534" },
        { city: "Kingwood, TX", range: "$9,761 – $40,308" },
        { city: "Friendswood, TX", range: "$8,905 – $36,772" },
        { city: "League City, TX", range: "$8,014 – $33,092" },
        { city: "Richmond, TX", range: "$7,613 – $31,437" },
        { city: "Fulshear, TX", range: "$8,969 – $37,037" },
      ],
    },
  ],
  matCost: [
    {
      name: "Asphalt",
      range: "$7,849.20 – $19,327.60",
      img: asset("./assets/c30e2b2ad658df3ed6a72590a294cdba.jpg"),
    },
    {
      name: "Metal",
      range: "$23,547.60 – $57,982.80",
      img: asset("./assets/6083c7f2d3bbc5c7a45dbf38210f85fb.jpg"),
    },
  ],
  sqftRows: [
    ["1,000 sq ft", "$4,830 – $8,710"],
    ["1,100 sq ft", "$5,115 – $12,595"],
    ["1,200 sq ft", "$5,580 – $13,740"],
    ["1,300 sq ft", "$6,045 – $14,885"],
    ["1,400 sq ft", "$6,510 – $16,030"],
    ["1,500 sq ft", "$6,975 – $17,175"],
    ["1,750 sq ft", "$9,415 – $17,937"],
    ["2,000 sq ft", "$10,760 – $20,500"],
    ["2,200 sq ft", "$11,836 – $22,550"],
    ["2,500 sq ft", "$13,450 – $25,625"],
    ["3,000 sq ft", "$14,850 – $31,350"],
  ].map(([a, b]) => ({ a, b })),
  other: [
    {
      t: "Roof Pitch",
      icon: asset("./assets/241d32a2dce1b2931c7380cd3cef5029.png"),
      d: "Steeper roofs need more labor, safety equipment and time to install, which raises the cost. Low-pitch roofs are easier for crews to access and usually more affordable.",
    },
    {
      t: "Seasonal Demand",
      icon: asset("./assets/3f0ec9ee17164616f3dcc9e0167dec9f.png"),
      d: "In Houston, demand spikes after spring storms and during hurricane season, which can drive up prices and wait times. Scheduling in the late fall or winter may help you secure lower rates.",
    },
  ],
  faqs: [
    {
      q: "How much does a new roof cost in Houston?",
      a: "In Greater Houston, a full asphalt roof replacement typically costs between $7,850 and $19,300, though your cost can vary based on roof size, pitch, complexity, material and local conditions like wind and hail requirements.",
    },
    {
      q: "How much does it cost to replace a 2,000 sq ft roof in Houston?",
      a: "A 2,000 sq ft roof typically costs about $10,760 – $20,500 to replace, depending on the material, roof pitch and how many layers need to be torn off.",
    },
    {
      q: "What time of year is the cheapest to replace a roof in Houston?",
      a: "Late fall and winter are usually the best times to book, since demand is lower than in spring storm season and summer. Houston’s mild winters also make it a good time for installation.",
    },
    {
      q: "How accurate is the roof cost calculator?",
      a: "The calculator gives you a reliable price range based on your roof’s measured size and pitch. For an exact price, we’ll inspect your roof and give you a free, detailed written estimate.",
    },
    {
      q: "Does homeowners insurance pay for a new roof in Houston?",
      a: "Often, yes, if the damage was caused by a covered event like hail, wind or a fallen tree. Wear and tear isn’t usually covered. We document storm damage with photos to help with your claim.",
    },
    {
      q: "Can I finance my new roof?",
      a: "Yes. We offer easy financing options with affordable monthly payments, so you can protect your home now and pay over time. Ask about financing during your free estimate.",
    },
  ],
};