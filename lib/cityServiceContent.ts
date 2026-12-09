import { asset } from "@/lib/links";

export type ServiceContentRaw = {
  h1: string;
  kicker: string;
  cta: string;
  tab: string;
  banner?: string;
  img: string;
  intro: string;
  whatH: string;
  whatP: string;
  listH: string;
  list: [string, string][];
};

export const CITY_SERVICE_CONTENT: Record<string, ServiceContentRaw> = {
  roofing: {
    h1: "{city}, TX",
    kicker: "Roofing Contractor",
    cta: "Free Roofing Estimate",
    tab: "INSTANT ROOF ESTIMATE",
    banner: "",
    img: "./assets/7ae8d85b216be415bc86e9a64724b220.jpg",
    intro:
      "Protect and upgrade your {city} home with expert roof repair, replacement and inspections from a trusted local team. We install durable, wind-rated roofing built for Houston-area storms. Schedule your free roofing estimate today!",
    whatH: "Trusted Roofing Contractor In {city}",
    whatP:
      "{city} homeowners count on The Crescent Builders for honest roof assessments and quality workmanship. Whether you need a quick leak repair or a complete GAF or Owens Corning roof replacement, our crew handles every step and backs the work with our 50-year workmanship warranty.",
    listH: "Our Roofing Process In {city}",
    list: [
      ["Free Inspection", "We inspect your roof, document problems with photos and explain what we find."],
      ["Clear Estimate", "You get a detailed written quote with material options and pricing."],
      ["Scheduling", "We plan installation around the weather and your schedule."],
      ["Installation", "Our crew protects your property and installs your roof to manufacturer standards."],
      ["Clean-Up & Final Walkthrough", "We clean up thoroughly and walk the project with you before we call it done."],
    ],
  },
  "roofing/repair": {
    h1: "Roof Repair",
    kicker: "In {city}",
    cta: "Schedule Your Roof Repair",
    tab: "INSTANT ROOF ESTIMATE",
    img: "./assets/fa712de2f8387c2aa0c703e84eab950d.jpg",
    intro:
      "Leaks, storm damage, missing shingles or failed flashing? Our team finds the source fast and repairs your {city} roof the right way, so a small problem never turns into a costly one. Get your free roof repair quote today!",
    whatH: "Roof Repair In {city}",
    whatP:
      "From hail and wind damage after a Gulf Coast storm to worn flashing and small leaks, we repair roofs across {city} quickly and match your existing shingles as closely as possible.",
    listH: "Common Roof Repairs In {city}",
    list: [
      ["Storm Damage", "Hail, wind and fallen limbs can crack or tear off shingles."],
      ["Roof Leaks", "We trace leaks to the source, not just the stain on your ceiling."],
      ["Flashing Repair", "Failed flashing around chimneys, vents and walls is a top cause of leaks."],
      ["Missing Or Curling Shingles", "We replace damaged shingles to restore protection."],
      ["Emergency Tarping", "We secure your roof fast after severe weather."],
    ],
  },
  "roofing/replacement": {
    h1: "Roof Replacement",
    kicker: "In {city}",
    cta: "Get A Roof Replacement Quote",
    tab: "INSTANT ROOF ESTIMATE",
    img: "./assets/7ae8d85b216be415bc86e9a64724b220.jpg",
    intro:
      "When repairs no longer make sense, we install a complete new roof system on your {city} home, from tear-off and decking repair to new shingles, ventilation and flashing. Get your free roof replacement quote today!",
    whatH: "Roof Replacement In {city}",
    whatP:
      "We replace asphalt, metal, clay tile and flat roofs across {city}, using GAF and Owens Corning systems installed to manufacturer standards and backed by our 50-year workmanship warranty.",
    listH: "Signs You Need A New Roof In {city}",
    list: [
      ["Age", "Most asphalt roofs in the Houston climate last 15–25 years."],
      ["Widespread Damage", "Storm damage across large areas is often better replaced than patched."],
      ["Repeated Leaks", "Ongoing leaks can mean the roof system is failing."],
      ["Granule Loss & Curling", "Worn shingles no longer protect your home well."],
      ["Sagging Or Soft Decking", "Structural issues should be addressed right away."],
    ],
  },
  "roofing/inspections": {
    h1: "Roof Inspections",
    kicker: "In {city}",
    cta: "Schedule Your Roof Inspection",
    tab: "INSTANT ROOF ESTIMATE",
    img: "./assets/49f74e80616fbac8943aacf0b7c9de46.jpg",
    intro:
      "{city}’s heat, humidity and storms can wear down a roof faster than you think. Our free roof inspections catch damage early so you can make informed repair or replacement decisions. Schedule your free roof inspection today!",
    whatH: "What Is A Roof Inspection?",
    whatP:
      "A roof inspection is a detailed check of your roof’s shingles, flashing, gutters, ventilation and decking. We document everything with photos and give {city} homeowners a clear, honest report with recommended next steps.",
    listH: "Our Roof Inspection Checklist",
    list: [
      ["Shingle & Surface Condition", "Cracks, curling, granule loss and hail or wind damage."],
      ["Flashing & Seal Integrity", "Chimneys, vents, skylights and wall transitions."],
      ["Gutter & Drainage Performance", "Proper flow away from your roof and foundation."],
      ["Attic Ventilation & Insulation", "Heat and moisture buildup that shortens roof life."],
      ["Structural Stability & Moisture", "Soft spots, rot and signs of leaks."],
    ],
  },
  siding: {
    h1: "{city}, TX",
    kicker: "Siding Contractor",
    cta: "Free Siding Estimate",
    tab: "INSTANT SIDING ESTIMATE",
    img: "./assets/f5a79bd0200644079da12da535e1835d.jpg",
    intro:
      "Upgrade your {city} home with durable vinyl, fiber cement or composite siding installed to handle heat, humidity and storms, while boosting curb appeal and energy efficiency. Get your free siding estimate today!",
    whatH: "Siding Replacement And Installation In {city}",
    whatP:
      "The Crescent Builders installs and repairs siding across {city} using products from trusted brands like LP SmartSide, James Hardie, Everlast and Norandex, with careful attention to trim, flashing and moisture protection.",
    listH: "Our Siding Process In {city}",
    list: [
      ["Free Inspection", "We check your siding for damage, moisture and pest issues."],
      ["Material Selection", "Compare vinyl, fiber cement and composite options and colors."],
      ["Removal & Prep", "We remove old siding and inspect the wall underneath."],
      ["Installation", "New siding is installed with proper flashing and trim details."],
      ["Final Walkthrough", "We clean up and review the finished project with you."],
    ],
  },
  "siding/inspections": {
    h1: "Siding Inspections",
    kicker: "In {city}",
    cta: "Schedule Your Siding Inspection",
    tab: "INSTANT SIDING ESTIMATE",
    img: "./assets/525c011736557d98ee3c25f7e30bafb4.jpg",
    intro:
      "Spot storm damage, moisture, loose panels and failing sealant before they turn into costly repairs. Our team inspects your {city} home’s siding and gives you clear, honest advice. Schedule your free siding inspection today!",
    whatH: "What Is A Siding Inspection?",
    whatP:
      "A siding inspection is a professional check of your panels, trim, seams, attachment points and sealant. In {city}’s humid climate, small gaps can let moisture behind siding, so catching them early matters.",
    listH: "What We Look For",
    list: [
      ["Panel & Surface Condition", "Cracks, holes, warping and fading."],
      ["Attachment & Alignment", "Loose or buckling panels."],
      ["Trim, Seams & Transitions", "Gaps where water can get in."],
      ["Moisture Warning Signs", "Staining, swelling, mold and rot."],
      ["Openings & Sealant", "Caulk and flashing around windows and doors."],
    ],
  },
  windows: {
    h1: "{city}, TX",
    kicker: "Replacement Window Installers",
    cta: "Get A Window Estimate",
    tab: "INSTANT WINDOW ESTIMATE",
    img: "./assets/8f0c045c80b7be5bf146398da75e791a.jpg",
    intro:
      "We install energy-efficient replacement windows in {city} homes, built to keep out Houston-area heat and storms while improving comfort, curb appeal and noise reduction. Request your free window estimate today!",
    whatH: "Window Replacement In {city}",
    whatP:
      "From double-hung and casement to picture and sliding windows, The Crescent Builders helps {city} homeowners choose and install windows that lower cooling bills and look great.",
    listH: "Our Window Replacement Process",
    list: [
      ["Free Consultation", "We measure your windows and discuss styles and materials."],
      ["Custom Order", "Windows are ordered to fit your openings precisely."],
      ["Professional Installation", "Old windows are removed and new ones sealed and insulated."],
      ["Trim & Finishing", "Interior and exterior trim is finished for a clean look."],
      ["Final Walkthrough", "We check operation and clean up."],
    ],
  },
  "windows/inspections": {
    h1: "Window Inspections",
    kicker: "In {city}",
    cta: "Schedule Your Window Inspection",
    tab: "INSTANT WINDOW ESTIMATE",
    img: "./assets/1c02b427ae5230024f1021611c75483f.jpg",
    intro:
      "Drafts, fogging, sticking sashes or moisture? Our team evaluates your {city} home’s windows and the openings around them, then explains what we find in plain language. Schedule your free window inspection today!",
    whatH: "What Is A Window Inspection?",
    whatP:
      "We review each window’s frame, sill, glass, seals, hardware and exterior sealing to find issues that affect comfort, energy efficiency and weather resistance in {city} homes.",
    listH: "What We Look For",
    list: [
      ["Frames & Sills", "Cracks, rot and gaps."],
      ["Glass & Seals", "Fogging between panes and cracked glass."],
      ["Operation & Hardware", "Sticking sashes and broken locks."],
      ["Weatherstripping", "Worn seals that cause drafts."],
      ["Water Intrusion", "Stains and failed flashing around the window."],
    ],
  },
  gutters: {
    h1: "{city}, TX",
    kicker: "Gutter Contractors",
    cta: "Get A Gutter Quote",
    tab: "INSTANT ROOF ESTIMATE",
    img: "./assets/c737c8d96779fe186e1b3446077ab42f.jpg",
    intro:
      "{city} downpours can damage foundations, flood landscaping and rot fascia fast. Our team installs and repairs seamless gutter systems built to handle Gulf Coast rain. Get your free gutter quote today!",
    whatH: "Seamless Gutters In {city}",
    whatP:
      "We install seamless, half-round and K-style gutters and gutter guards in aluminum, copper, vinyl and galvanized steel, sized for your {city} home’s roof and rainfall.",
    listH: "Our Gutter Services",
    list: [
      ["New Gutter Installation", "Seamless gutters custom-formed on site."],
      ["Gutter Replacement", "Remove failing gutters and install a new system."],
      ["Gutter Guards", "Keep leaves and debris out."],
      ["Downspout Upgrades", "Move water safely away from your foundation."],
      ["Tune-Ups", "Cleaning, realignment and sealing."],
    ],
  },
  doors: {
    h1: "{city}, TX",
    kicker: "Door Replacement Company",
    cta: "Get A Door Estimate",
    tab: "INSTANT ROOF ESTIMATE",
    img: "./assets/7ed1075538b44ba1f75110ac95b690cb.jpg",
    intro:
      "Upgrade your {city} home’s entryways with professionally installed doors that improve energy efficiency, security and curb appeal while standing up to Houston-area heat and storms. Schedule your free estimate today!",
    whatH: "Door Installation In {city}",
    whatP:
      "The Crescent Builders installs entry, patio and storm doors across {city}, with weather-tight installation and finishes that match your home’s style.",
    listH: "Types Of Doors We Install",
    list: [
      ["Entry Doors", "Wood-look, fiberglass and steel front doors."],
      ["Patio Doors", "Sliding, French and hinged doors."],
      ["Storm Doors", "Extra protection and ventilation."],
      ["Hardware & Locks", "Upgraded security hardware."],
      ["Trim & Weatherproofing", "Sealed for comfort and efficiency."],
    ],
  },
};

export function serviceContentImg(path: string) {
  return asset(path);
}

const costLabelMap: Record<string, string> = {
  roofing: "a new roof",
  "roofing/repair": "roof repair",
  "roofing/replacement": "a roof replacement",
  "roofing/inspections": "a roof inspection",
  siding: "new siding",
  "siding/inspections": "a siding inspection",
  windows: "window replacement",
  "windows/inspections": "a window inspection",
  gutters: "new gutters",
  doors: "a new door",
};

export function buildServiceFaqs(
  key: string,
  label: string,
  cityName: string,
  county: string,
  roof: string,
  hoas: string[],
  note: string
) {
  const costThing = costLabelMap[key] || label.toLowerCase();
  return [
    {
      q: `What does ${costThing} cost in ${cityName}?`,
      a: /inspections$/.test(key)
        ? `Inspections in ${cityName} are free, and include photos and a written report. If repairs are needed, we’ll give you a free, detailed estimate.`
        : (key === "roofing" || key === "roofing/replacement"
            ? `A full roof replacement on an average-sized ${cityName} home typically costs ${roof}. `
            : "") +
          "Your exact price depends on your home’s size, materials and the scope of work. We provide free, detailed written estimates.",
    },
    {
      q: `Do you serve all of ${cityName}?`,
      a: `Yes. We serve ${cityName} and surrounding communities from our Houston office at 1737 Stebbins Dr, including neighborhoods like ${hoas.slice(0, 2).join(" and ")}.`,
    },
    {
      q: `Do I need HOA approval in ${cityName}?`,
      a: note + " We can help prepare your HOA submittal.",
    },
    {
      q: "Is your work covered by a warranty?",
      a: "Yes. Our work is backed by our 50-year workmanship warranty, and most materials also include a manufacturer warranty.",
    },
  ];
}