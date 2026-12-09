export type City = {
  slug: string;
  name: string;
  county: string;
  banner: string;
  roof: string;
  hoas: string[];
  note: string;
};

export const CITIES: City[] = [
  {
    slug: "houston",
    name: "Houston",
    county: "Harris County",
    banner: "/assets/fb71d0ccfd95c12b3f825de79f061b27.jpg",
    roof: "$7,440 – $18,320",
    hoas: ["Memorial", "The Heights", "Meyerland", "Spring Branch", "Westchase"],
    note: "Many Houston neighborhoods have deed restrictions that cover roof materials, colors and exterior changes.",
  },
  {
    slug: "katy",
    name: "Katy",
    county: "Fort Bend, Harris & Waller Counties",
    banner: "/assets/c0637a1574fc7cde862a601331a177e6.jpg",
    roof: "$10,120 – $19,280",
    hoas: ["Cinco Ranch", "Cross Creek Ranch", "Elyson", "Grand Lakes", "Firethorne"],
    note: "Most Katy master-planned communities require HOA architectural approval before a new roof, siding or window color change.",
  },
  {
    slug: "sugar-land",
    name: "Sugar Land",
    county: "Fort Bend County",
    banner: "/assets/90861f66e2bc88885539c9f79851f623.jpg",
    roof: "$10,055 – $19,157",
    hoas: ["First Colony", "Riverstone", "Telfair", "Greatwood", "Avalon"],
    note: "Sugar Land communities like First Colony and Riverstone have design guidelines for roofing and exterior materials.",
  },
  {
    slug: "pearland",
    name: "Pearland",
    county: "Brazoria & Harris Counties",
    banner: "/assets/ab6361268ba8f1e8e7eb0ab98dd8e831.jpg",
    roof: "$7,054 – $17,369",
    hoas: ["Shadow Creek Ranch", "Silverlake", "Southern Trails", "Green Tee Terrace"],
    note: "Pearland HOAs often specify approved shingle colors and require approval before work begins.",
  },
  {
    slug: "cypress",
    name: "Cypress",
    county: "Harris County",
    banner: "/assets/8a64027d8f4f6e9adb38811f9a478b5f.jpg",
    roof: "$9,958 – $18,973",
    hoas: ["Bridgeland", "Towne Lake", "Fairfield", "Coles Crossing", "Blackhorse Ranch"],
    note: "Cypress master-planned communities typically review roof and exterior changes through an architectural committee.",
  },
  {
    slug: "spring",
    name: "Spring",
    county: "Harris & Montgomery Counties",
    banner: "/assets/f5a79bd0200644079da12da535e1835d.jpg",
    roof: "$7,440 – $18,320",
    hoas: ["Gleannloch Farms", "Spring Creek Oaks", "Northgate Forest", "Augusta Pines"],
    note: "Several Spring neighborhoods have HOA rules for roof materials, colors and siding.",
  },
  {
    slug: "the-woodlands",
    name: "The Woodlands",
    county: "Montgomery County",
    banner: "/assets/aa3706c85629c42196987a8559334356.jpg",
    roof: "$15,201 – $32,092",
    hoas: ["Sterling Ridge", "Creekside Park", "Alden Bridge", "Cochran’s Crossing", "Panther Creek"],
    note: "The Woodlands Township requires covenant review for most exterior changes, including roof color and material.",
  },
  {
    slug: "tomball",
    name: "Tomball",
    county: "Harris County",
    banner: "/assets/175c5abfbc0ca6718c24bb41cdd87475.jpg",
    roof: "$8,153 – $33,665",
    hoas: ["Northpointe", "Wildwood at Northpointe", "Lakewood Forest"],
    note: "Some Tomball communities have HOA guidelines for exterior materials and colors.",
  },
  {
    slug: "missouri-city",
    name: "Missouri City",
    county: "Fort Bend County",
    banner: "/assets/ffa362c8c26329b8043624e3b3cb078d.jpg",
    roof: "$10,055 – $19,157",
    hoas: ["Sienna", "Quail Valley", "Lake Olympia", "Riverstone"],
    note: "Sienna and other Missouri City communities review roofing and exterior changes before approval.",
  },
  {
    slug: "richmond",
    name: "Richmond",
    county: "Fort Bend County",
    banner: "/assets/c0637a1574fc7cde862a601331a177e6.jpg",
    roof: "$7,613 – $31,437",
    hoas: ["Pecan Grove", "Harvest Green", "Veranda", "Long Meadow Farms"],
    note: "Richmond-area HOAs often specify approved roof styles and colors.",
  },
  {
    slug: "fulshear",
    name: "Fulshear",
    county: "Fort Bend County",
    banner: "/assets/90861f66e2bc88885539c9f79851f623.jpg",
    roof: "$8,969 – $37,037",
    hoas: ["Cross Creek Ranch", "Fulbrook on Fulshear Creek", "Jordan Ranch", "Weston Lakes"],
    note: "Fulshear master-planned communities require HOA approval for exterior updates.",
  },
  {
    slug: "humble",
    name: "Humble",
    county: "Harris County",
    banner: "/assets/ab6361268ba8f1e8e7eb0ab98dd8e831.jpg",
    roof: "$7,405 – $30,578",
    hoas: ["Eagle Springs", "Atascocita Shores", "Walden on Lake Houston"],
    note: "Many Humble and Atascocita neighborhoods have HOA exterior guidelines.",
  },
  {
    slug: "kingwood",
    name: "Kingwood",
    county: "Harris & Montgomery Counties",
    banner: "/assets/fb71d0ccfd95c12b3f825de79f061b27.jpg",
    roof: "$9,761 – $40,308",
    hoas: ["Kingwood Service Association villages", "Elm Grove", "Kings Forest", "Bear Branch"],
    note: "Kingwood villages require architectural approval for roofing and exterior changes.",
  },
  {
    slug: "league-city",
    name: "League City",
    county: "Galveston County",
    banner: "/assets/8a64027d8f4f6e9adb38811f9a478b5f.jpg",
    roof: "$8,014 – $33,092",
    hoas: ["South Shore Harbour", "Victory Lakes", "Tuscan Lakes", "Westover Park"],
    note: "League City is close to the coast, so wind-rated roofing and HOA approval are both common considerations.",
  },
  {
    slug: "friendswood",
    name: "Friendswood",
    county: "Galveston & Harris Counties",
    banner: "/assets/f5a79bd0200644079da12da535e1835d.jpg",
    roof: "$8,905 – $36,772",
    hoas: ["West Ranch", "Wedgewood Village", "Forest Bend"],
    note: "Friendswood communities like West Ranch have guidelines for roofing and exterior updates.",
  },
  {
    slug: "bellaire",
    name: "Bellaire",
    county: "Harris County",
    banner: "/assets/aa3706c85629c42196987a8559334356.jpg",
    roof: "$15,201 – $32,092",
    hoas: ["Bellaire neighborhoods with deed restrictions"],
    note: "Bellaire homes often have deed restrictions, and the City of Bellaire issues building permits for exterior work.",
  },
  {
    slug: "pasadena",
    name: "Pasadena",
    county: "Harris County",
    banner: "/assets/175c5abfbc0ca6718c24bb41cdd87475.jpg",
    roof: "$6,910 – $28,534",
    hoas: ["Golfcrest", "Red Bluff Terrace", "Parkview"],
    note: "Some Pasadena neighborhoods have deed restrictions for exterior changes.",
  },
];

export function getCity(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
