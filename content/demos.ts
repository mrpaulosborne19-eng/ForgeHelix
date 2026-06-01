export type DemoPalette = {
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  surface: string;
  /** Optional second accent for moods that need a warmer/colder secondary. */
  accentAlt?: string;
};

export type DemoFonts = {
  /** CSS var name for display font, e.g. "--font-cormorant". */
  display: string;
  /** CSS var name for body font. */
  body: string;
};

/** Metadata for the splash preview tile shown on the ForgedHelix homepage's
 *  Concept Work cards — a typographic peek in the demo's own brand. */
export type DemoPreview = {
  mark: string;
  wordmark: string;
  eyebrow: string;
  h1Top: string;
  h1Bot: string;
  cta: string;
  /** Literal CSS font-family string for the preview tile's display text. */
  fontFamily: string;
};

export type DemoService = {
  name: string;
  description: string;
  price?: string;
};

export type DemoTestimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Demo = {
  slug: string;
  industry: string;
  business: string;
  tagline: string;
  location: string;
  summary: string;
  palette: DemoPalette;
  fonts: DemoFonts;
  preview: DemoPreview;
  /** Path to the first / hero photo from the demo page — used as the
   *  thumbnail on the Concept Work cards on the marketing homepage. */
  thumbnail: string;
  services: DemoService[];
  testimonials: DemoTestimonial[];
  trust: { label: string; value: string }[];
  contact: {
    phone: string;
    email: string;
    address: string;
    hours: string;
  };
  hero: { image: string; alt: string };
  midImage: { image: string; alt: string };
};

export const demos: Demo[] = [
  {
    slug: "serenity-yoga",
    industry: "Yoga & wellness",
    business: "Serenity Yoga Co.",
    tagline: "A neighborhood studio for the rest of your week.",
    location: "Asheville, North Carolina",
    summary:
      "Editorial typography, warm sage palette, and a class-booking flow that feels less like software and more like the studio itself.",
    palette: {
      bg: "#0e0b08",
      fg: "#f4ede3",
      muted: "#c8b9a3",
      accent: "#b98b4a",
      surface: "#1c1611",
      accentAlt: "#d6b079",
    },
    fonts: {
      display: "--font-cormorant",
      body: "--font-dm-sans",
    },
    preview: {
      mark: "S",
      wordmark: "SERENITY",
      eyebrow: "ASHEVILLE · STUDIO",
      h1Top: "Refined practice.",
      h1Bot: "Steady returns.",
      cta: "BOOK A CLASS",
      fontFamily:
        '"Cormorant Garamond", "Instrument Serif", Georgia, serif',
    },
    thumbnail: "/demos/serenity-yoga/hero.jpg",
    services: [
      {
        name: "Vinyasa Flow",
        description:
          "60-minute flowing sequence built around breath. Most weeks, three times a day, every level welcome.",
        price: "$22 drop-in",
      },
      {
        name: "Restorative & Yin",
        description:
          "Slow, propped, ninety minutes of held shapes. The class everyone tells themselves they don't need until they take it.",
        price: "$24 drop-in",
      },
      {
        name: "Beginner Foundations",
        description:
          "Four-week intro series. You learn the postures by name, the breath by feel, and the room by Wednesday two.",
        price: "$120 series",
      },
      {
        name: "Private Sessions",
        description:
          "One teacher, one student, one hour. Designed for injury recovery, pregnancy, or simply wanting your own pace.",
        price: "From $95",
      },
    ],
    trust: [
      { label: "Founded", value: "2017" },
      { label: "Teachers on staff", value: "8" },
      { label: "Class sizes", value: "Capped at 14" },
    ],
    testimonials: [
      {
        quote:
          "I had quit yoga twice before finding Serenity. The teachers actually watch you. That sounds simple — it isn't.",
        name: "Maya R.",
        role: "Member since 2021",
      },
      {
        quote:
          "Walked in for a beginner class skeptical. Eight months later it's the part of my week I plan around.",
        name: "Jordan K.",
        role: "Foundations graduate",
      },
    ],
    contact: {
      phone: "(555) 248-0193",
      email: "hello@serenityyoga.co",
      address: "412 Haywood Road, West Asheville, NC 28806",
      hours: "Mon–Fri 6a–8:30p · Sat–Sun 8a–4p",
    },
    hero: {
      image:
        "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1800&q=80",
      alt: "Yoga student in low lunge in a sunlit studio",
    },
    midImage: {
      image:
        "https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&w=1600&q=80",
      alt: "Rolled mats and props in a quiet studio corner",
    },
  },
  {
    slug: "cedar-grove-tree",
    industry: "Tree services",
    business: "Cedar Grove Tree Service",
    tagline: "Heavy trees. Tight properties. Done before lunch.",
    location: "Bend, Oregon",
    summary:
      "Bold display type, safety-orange accent, and a phone-first layout aimed at people standing under a leaning tree at 7am.",
    palette: {
      bg: "#E8DDC8",
      fg: "#1F3326",
      muted: "#5C6B5A",
      accent: "#FF6B35",
      surface: "#1F3326",
      accentAlt: "#D4B896",
    },
    fonts: {
      display: "--font-archivo-black",
      body: "--font-geist",
    },
    preview: {
      mark: "▲",
      wordmark: "CEDAR GROVE",
      eyebrow: "BEND, OR · EST. 2003",
      h1Top: "Cleaner lots.",
      h1Bot: "Calmer yards.",
      cta: "GET A FREE QUOTE",
      fontFamily: '"Archivo Black", "Oswald", "Arial Narrow", sans-serif',
    },
    thumbnail: "/demos/cedar-grove-tree/crew-removal.jpg",
    services: [
      {
        name: "Tree Removal",
        description:
          "Hazard trees, dead trees, the one too close to the house. We crane, climb, or fell — whichever keeps your siding intact.",
      },
      {
        name: "24/7 Storm Response",
        description:
          "Limb on a car, tree through a fence, power line concern. Average response inside 90 minutes within Bend city limits.",
      },
      {
        name: "Pruning & Crown Reduction",
        description:
          "ISA-certified pruning that respects the tree. We don't top, and we'll tell you why nobody serious does.",
      },
      {
        name: "Stump Grinding",
        description:
          "Down to 6 inches below grade. Cleanup included — we leave the lawn so you can plant on it next weekend.",
      },
      {
        name: "Lot Clearing",
        description:
          "Building? We clear, chip, and stack so your foundation crew shows up to a finished pad, not a logging show.",
      },
    ],
    trust: [
      { label: "Years in Bend", value: "21" },
      { label: "Fully insured", value: "CCB #198440" },
      { label: "Avg response", value: "Under 90 min" },
    ],
    testimonials: [
      {
        quote:
          "Half a ponderosa in the driveway at 6am. Cedar Grove had a truck here by eight and the driveway clear by noon.",
        name: "Dale W.",
        role: "Homeowner, Old Mill District",
      },
      {
        quote:
          "Two big firs over the roof line. Came in $1,400 under the next quote and didn't leave a single divot in the lawn.",
        name: "Priya S.",
        role: "Homeowner, Awbrey Butte",
      },
    ],
    contact: {
      phone: "(555) 384-7700",
      email: "dispatch@cedargrovetree.com",
      address: "2210 NE 1st Street, Bend, OR 97701",
      hours: "Crews 6a–7p · Emergency line 24/7",
    },
    hero: {
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80",
      alt: "Tall conifer forest backlit by morning sun",
    },
    midImage: {
      image:
        "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1600&q=80",
      alt: "Freshly cut log rounds stacked in a clearing",
    },
  },
  {
    slug: "peak-ridge-roofing",
    industry: "Roof repair",
    business: "Peak Ridge Roofing",
    tagline: "Roofs that outlast the next hailstorm — and the one after.",
    location: "Denver, Colorado",
    summary:
      "Industrial palette, condensed display type, and an insurance-claim workflow front and center for the Front Range hail season.",
    palette: {
      bg: "#F7F8FA",
      fg: "#0E1A2B",
      muted: "#5C6975",
      accent: "#3498DB",
      surface: "#ECEFF1",
      accentAlt: "#E74C3C",
    },
    fonts: {
      display: "--font-bebas",
      body: "--font-roboto",
    },
    preview: {
      mark: "R",
      wordmark: "PEAK RIDGE",
      eyebrow: "FRONT RANGE STORMS · 24/7",
      h1Top: "Hail comes.",
      h1Bot: "We don't leave.",
      cta: "FREE INSPECTION",
      fontFamily: '"Bebas Neue", "Oswald", "Arial Narrow", sans-serif',
    },
    thumbnail: "/demos/peak-ridge-roofing/hero.jpg",
    services: [
      {
        name: "Storm & Hail Repair",
        description:
          "Free post-storm inspection, photo-documented for your carrier. We work directly with adjusters so you stop chasing paperwork.",
      },
      {
        name: "Full Roof Replacement",
        description:
          "Asphalt, metal, or synthetic slate. Crews of six. Most homes torn off, dried in, and shingled inside two days.",
      },
      {
        name: "Leak Diagnostics",
        description:
          "We track water back to where it actually came in, not where it dripped. Repair quote on the spot, not a sales pitch.",
      },
      {
        name: "Gutters & Flashing",
        description:
          "Seamless 6-inch aluminum, color-matched. We replace flashing on every job — it's where roofs really fail.",
      },
      {
        name: "Insurance Claim Help",
        description:
          "We meet your adjuster on the roof, photograph what they miss, and translate the estimate. No upcharges, no surprises.",
      },
    ],
    trust: [
      { label: "Founded", value: "2009" },
      { label: "Manufacturer-certified", value: "GAF Master Elite®" },
      { label: "Warranty", value: "Workmanship 10 yrs" },
    ],
    testimonials: [
      {
        quote:
          "Hail in May, claim filed in June, new roof by July. They handled three calls with State Farm so I didn't have to.",
        name: "Carla T.",
        role: "Homeowner, Wash Park",
      },
      {
        quote:
          "We had three estimates. Peak Ridge was the only one who got on the roof before quoting. Job was clean, on time, on budget.",
        name: "Ben H.",
        role: "Homeowner, Highlands Ranch",
      },
    ],
    contact: {
      phone: "(555) 712-4408",
      email: "office@peakridgeroofing.com",
      address: "3460 S Broadway, Englewood, CO 80113",
      hours: "Mon–Fri 7a–6p · Sat 8a–1p · 24/7 storm line",
    },
    hero: {
      image:
        "https://images.unsplash.com/photo-1632323093590-d24ddcfdac4d?auto=format&fit=crop&w=1800&q=80",
      alt: "Steep residential rooflines against a stormy Colorado sky",
    },
    midImage: {
      image:
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
      alt: "Roof crew shingling a residential home",
    },
  },
];

export function getDemo(slug: string): Demo | undefined {
  return demos.find((d) => d.slug === slug);
}
