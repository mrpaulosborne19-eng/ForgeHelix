export const brand = {
  name: "ForgedHelix",
  email: "hello@forgedhelix.com",
  tagline:
    "Premium websites for the businesses that actually keep things running.",
  location: "Silverthorne, CO",
};

export const locations = [
  "Silverthorne",
  "Dillon",
  "Frisco",
  "Breckenridge",
  "Summit County",
  "Vail",
  "Eagle",
  "Steamboat",
];

export const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
];

export const heroMeta = [
  { label: "Typical launch", value: "1–3 weeks" },
  { label: "Starting at", value: "$1,500" },
  { label: "You own", value: "Everything" },
  { label: "Based in", value: "Silverthorne, CO" },
];

export const services = [
  {
    number: "01",
    title: "Custom websites",
    description:
      "A site built for your business, your service area, and your phone — not a template anyone with a credit card could buy. Designed, written, and shipped by us.",
  },
  {
    number: "02",
    title: "Site refreshes",
    description:
      "You have a site. It works, mostly. It just looks like every other business in your industry. We rebuild the look without disrupting the leads.",
  },
  {
    number: "03",
    title: "Lead-driving add-ons",
    description:
      "Click-to-call, online booking, local SEO, review pulls from Google. The pieces that turn a website into actual phone calls.",
  },
];

export type Tier = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
};

export const tiers: Tier[] = [
  {
    name: "Starter",
    price: "1,500",
    tagline: "A clean, professional one-page site. Live in about 2 weeks.",
    features: [
      "Single-page custom design",
      "Mobile-optimized",
      "Click-to-call & contact form",
      "Basic local SEO",
      "Free hosting for year one",
    ],
  },
  {
    name: "Standard · Most chosen",
    price: "3,000",
    tagline: "A multi-page site that grows with your business.",
    features: [
      "Up to 5 custom pages",
      "Services / Work / About / Contact",
      "Online booking integration",
      "Full local SEO setup",
      "Google Business Profile tune-up",
      "30 days of post-launch tweaks",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "5,500",
    tagline: "Editorial-grade design for businesses that want to stand alone.",
    features: [
      "Up to 10 pages",
      "Custom photography direction",
      "Copywriting included",
      "Booking, payments, & CRM hooks",
      "90 days of post-launch support",
      "Quarterly performance review",
    ],
  },
];

export const processSteps = [
  {
    week: "Week 01 / Discovery",
    name: "We listen.",
    description:
      "A 30-minute call. We learn what you do, who you do it for, and what the site needs to actually accomplish.",
  },
  {
    week: "Week 02 / Design",
    name: "We draw it.",
    description:
      "A full visual mockup of your homepage. No vague wireframes — you see exactly what you're getting.",
  },
  {
    week: "Week 03 / Build",
    name: "We ship it.",
    description:
      "Real code, real fast. Mobile-first, SEO-ready, and built so you can update it without us.",
  },
  {
    week: "Week 04 / Launch",
    name: "We hand it over.",
    description:
      "You own the site, the domain, and the content. We're here when you want us, and out of the way when you don't.",
  },
];

export const faqs = [
  {
    q: "Do I own my website when we're done?",
    a: "Yes — every line of it. The site, the domain, the content, the photos. You can move it, edit it, sell it, walk away from us at any time. No hostage situation.",
  },
  {
    q: "What if I want changes after launch?",
    a: "Every plan includes a post-launch tweak window (30 to 90 days). After that, simple changes are billed at $95/hr or by a flat monthly retainer if you'd prefer predictability.",
  },
  {
    q: "Can you write the copy for me?",
    a: "Yes — included on the Premium tier, optional add-on on the others. We interview you, then write words that sound like a competent human, not a chatbot.",
  },
  {
    q: "Do you handle SEO?",
    a: "Local SEO is built into every site (Google Business setup, location schema, service-area pages, fast mobile load). We don't do speculative national-keyword SEO — that's a different industry and a different bill.",
  },
  {
    q: "How does hosting work?",
    a: "First year is on us. After that, it's roughly $12/month on a fast, reliable host — or you can take it elsewhere. We don't make money on hosting markups.",
  },
  {
    q: "What if I'm not happy with the design?",
    a: "Two full design revisions are baked in. If after that we still haven't landed it, we'll have an honest conversation and a fair exit.",
  },
];

export const industries = [
  "Plumbing",
  "HVAC",
  "Tree services",
  "Yoga & wellness",
  "Roof repair",
];
