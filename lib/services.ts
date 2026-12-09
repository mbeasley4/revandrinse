import { ADDONS, PACKAGES, SERVICE_AREA_ANSWER, VEHICLES } from "./business";

// Content for the /services pages. Everything here restates what the site
// already says elsewhere (service cards, FAQ, pricing) — edit the wording
// freely, but keep the facts in step with lib/business.ts.

type PackageId = (typeof PACKAGES)[number]["id"];
type AddonId = (typeof ADDONS)[number]["id"];

export interface ServicePage {
  slug: string;
  /** Short name used in links and breadcrumbs. */
  name: string;
  /** One line for cards on the services index. */
  summary: string;
  metaDescription: string;
  intro: string[];
  includedHeading: string;
  included: { title: string; detail: string }[];
  /** Set for the three priced packages. */
  packageId?: PackageId;
  /** Set for the two add-ons, which are priced by severity. */
  addonId?: AddonId;
  faqs: { q: string; a: string }[];
}

const priceLine = (id: PackageId) => {
  const pkg = PACKAGES.find((p) => p.id === id)!;
  return VEHICLES.map((v) => `$${pkg.prices[v.id]} for a ${v.inMessage}`).join(" and ");
};

const MOBILE_FAQ = {
  q: "Do I have to drop my vehicle off?",
  a: "No. We're a mobile detailer, so we come to your home or office.",
};

const AREA_FAQ = { q: "Do you service my area?", a: SERVICE_AREA_ANSWER };

const PRICE_VARIES =
  "Prices may vary based on excessive pet hair, spot treatment and stain removal, or excessive dirt and debris.";

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "interior-detailing",
    name: "Interior Detailing",
    summary:
      "Floor mat and carpet cleaning, vacuuming, surface wipe down, leather conditioning and steam cleaning.",
    metaDescription:
      "Mobile interior car detailing in Madeira & Greater Cincinnati, OH. Vacuuming, carpet shampooing, steam cleaning & leather conditioning at your home or office. From $180.",
    intro: [
      "Our Interior Package is a deep clean of the cabin: the carpets, mats, seats and every hard surface you touch.",
      "We bring everything to your driveway or office parking lot, so there's no drop-off and no waiting room.",
    ],
    includedHeading: "What's included",
    included: [
      { title: "Deep vacuuming", detail: "Carpets, floor mats and seats vacuumed thoroughly." },
      {
        title: "Carpet shampooing",
        detail: "Floor mats and carpets shampooed with hot-water extraction.",
      },
      { title: "Steam cleaning", detail: "High-temperature steam on all hard surfaces to lift grime and bacteria." },
      { title: "Surface wipe down", detail: "Interior surfaces wiped clean." },
      { title: "Leather conditioning", detail: "Leather cleaned and conditioned." },
    ],
    packageId: "interior",
    faqs: [
      {
        q: "How much does an interior detail cost?",
        a: `The Interior Package is ${priceLine("interior")}. ${PRICE_VARIES}`,
      },
      {
        q: "What's included in an interior detail?",
        a: "Deep vacuuming, surface wipe-down, leather conditioning, carpet shampooing with hot-water extraction, and steam cleaning of all hard surfaces.",
      },
      MOBILE_FAQ,
      AREA_FAQ,
    ],
  },
  {
    slug: "exterior-detailing",
    name: "Exterior Detailing",
    summary:
      "Wheel cleaning, prewash and a contact wash that protects your paint from wear and scratches.",
    metaDescription:
      "Mobile exterior car detailing in Madeira & Greater Cincinnati, OH. Wheel cleaning, prewash & a careful contact wash at your home or office. From $50.",
    intro: [
      "Our Exterior Package is a careful wash done in the right order, so dirt is lifted off the paint instead of dragged across it.",
      "We come to you anywhere in our service area — no drive-through brushes, no drop-off.",
    ],
    includedHeading: "What's included",
    included: [
      { title: "Wheel cleaning", detail: "Wheels cleaned of built-up grime." },
      { title: "Prewash", detail: "Loose dirt is loosened and rinsed away before anything touches the paint." },
      {
        title: "Contact wash",
        detail: "A hand wash done to prevent wear and scratches on your paint.",
      },
    ],
    packageId: "exterior",
    faqs: [
      {
        q: "How much does an exterior detail cost?",
        a: `The Exterior Package is ${priceLine("exterior")}. ${PRICE_VARIES}`,
      },
      {
        q: "What happens if the weather is bad on the day?",
        a: "Depending on the weather on the day of your appointment, we may recommend an interior package instead.",
      },
      {
        q: "Can I add a clay bar treatment?",
        a: "Yes. Clay Bar Treatment is available as an add-on, and its price varies by severity.",
      },
      MOBILE_FAQ,
      AREA_FAQ,
    ],
  },
  {
    slug: "full-detail",
    name: "Full Detail",
    summary: "Our Interior and Exterior packages together — the best value we offer.",
    metaDescription:
      "Full mobile car detailing in Madeira & Greater Cincinnati, OH. Complete interior and exterior detail at your home or office in 3–5 hours. From $220.",
    intro: [
      "The Full Package combines our Interior and Exterior packages in a single visit, and it's our best value.",
      "Most full details take 3–5 hours depending on vehicle size and condition. We come to you, so your day carries on while we work.",
    ],
    includedHeading: "What's included",
    included: [
      {
        title: "Everything in the Exterior Package",
        detail: "Wheel cleaning, prewash and a contact wash that protects your paint.",
      },
      {
        title: "Everything in the Interior Package",
        detail:
          "Deep vacuuming, carpet shampooing with hot-water extraction, steam cleaning, surface wipe down and leather conditioning.",
      },
    ],
    packageId: "full",
    faqs: [
      {
        q: "How much does a full detail cost?",
        a: `The Full Package is ${priceLine("full")}. ${PRICE_VARIES}`,
      },
      {
        q: "How long does a full detail take?",
        a: "Most full interior + exterior details take 3–5 hours depending on vehicle size and condition. We come to you — no drop-off needed.",
      },
      {
        q: "What happens if the weather is bad on the day?",
        a: "Depending on the weather on the day of your appointment, we may recommend an interior package instead.",
      },
      AREA_FAQ,
    ],
  },
  {
    slug: "clay-bar-treatment",
    name: "Clay Bar Treatment",
    summary: "Removes embedded contaminants that washing can't reach, for a glass-smooth finish.",
    metaDescription:
      "Mobile clay bar treatment in Madeira & Greater Cincinnati, OH. Removes fallout, rail dust & road tar for a glass-smooth finish. Available as an add-on to any detail.",
    intro: [
      "If your paint still feels rough after a wash, the cause is contamination bonded to the surface. A clay bar treatment removes it.",
      "It's available as an add-on to our packages, and we do it at your home or office.",
    ],
    includedHeading: "What it does",
    included: [
      {
        title: "Removes what washing leaves behind",
        detail: "Embedded contaminants such as fallout, rail dust and road tar.",
      },
      { title: "Glass-smooth finish", detail: "Paint that feels smooth to the touch again." },
      { title: "Ready for protection", detail: "Leaves the surface ready for polish or wax." },
    ],
    addonId: "clay",
    faqs: [
      {
        q: "What does a clay bar treatment do?",
        a: "It removes embedded contaminants — fallout, rail dust, road tar — that washing can't reach, leaving a glass-smooth surface ready for polish or wax.",
      },
      {
        q: "How much does a clay bar treatment cost?",
        a: "Clay Bar Treatment is an add-on and its price varies by severity. Text us and we'll give you a quote.",
      },
      MOBILE_FAQ,
      AREA_FAQ,
    ],
  },
  {
    slug: "stain-extraction",
    name: "Stain Extraction",
    summary: "Hot-water extraction that lifts stains and eliminates odors.",
    metaDescription:
      "Mobile car stain extraction in Madeira & Greater Cincinnati, OH. Hot-water extraction lifts stains & eliminates odors. Available as an add-on to any detail.",
    intro: [
      "Spills, mud and whatever the kids left behind: stain extraction targets the marks a standard clean can't shift.",
      "It's available as an add-on to our packages, and we do it at your home or office.",
    ],
    includedHeading: "What it does",
    included: [
      { title: "Hot-water extraction", detail: "Lifts stains out of the fabric rather than masking them." },
      { title: "Odor removal", detail: "Eliminates the odors that stains leave behind." },
      { title: "Spot treatment", detail: "Focused on the areas that need it most." },
    ],
    addonId: "stain",
    faqs: [
      {
        q: "How much does stain extraction cost?",
        a: "Stain Extraction is an add-on and its price varies by severity. Text us and we'll give you a quote.",
      },
      {
        q: "Isn't carpet cleaning already part of the Interior Package?",
        a: "The Interior Package includes carpet shampooing with hot-water extraction. Stain Extraction is the add-on for heavier staining that needs extra spot treatment.",
      },
      MOBILE_FAQ,
      AREA_FAQ,
    ],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
