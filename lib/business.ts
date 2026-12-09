// Single source of truth for the facts that appear in more than one place
// (page copy, the quote picker, FAQ answers and schema.org structured data).
// Search engines compare these against each other and against the Google
// Business Profile, so they must not drift apart.

// The live site. Canonical links, the sitemap and structured data are all built
// from this, so it must be the address the site is actually served at.
export const SITE_URL = "https://www.revandrinseauto.com";
export const PHONE_E164 = "+15134322052";
export const PHONE_DISPLAY = "(513) 432-2052";

/** Link that opens the visitor's messaging app with `message` already written.
 *  "?&body=" is the form that both iOS and Android messaging apps accept. */
export const smsHref = (message: string) =>
  `sms:${PHONE_E164}?&body=${encodeURIComponent(message)}`;

export const TRAVEL_CHARGE_NOTE = "a travel charge may apply depending on your location.";

/** Every community we list as served. The first five are the ones named in prose. */
export const SERVICE_AREAS = [
  "Madeira",
  "Blue Ash",
  "Montgomery",
  "Hyde Park",
  "Anderson Township",
  "Indian Hill",
  "Kenwood",
  "Mason",
  "West Chester",
  "Symmes Township",
  "Loveland",
  "Sharonville",
  "Evendale",
  "Forest Park",
  "Norwood",
  "Milford",
  "Landen",
  "Springboro",
] as const;

export const PRIMARY_AREAS = SERVICE_AREAS.slice(0, 5);

export const SERVICE_AREA_ANSWER = `We're mobile and serve ${PRIMARY_AREAS.join(", ")}, and the broader I-275 corridor around Cincinnati, Ohio. A travel charge may apply depending on your location. Text us and we'll confirm.`;

export const VEHICLES = [
  { id: "small", label: "Sedan / Small SUV", inMessage: "sedan / small SUV" },
  { id: "large", label: "Large SUV / Truck / Van", inMessage: "large SUV / truck / van" },
] as const;

export const PACKAGES = [
  {
    id: "exterior",
    name: "Exterior Package",
    description:
      "Wheel cleaning, prewash & contact wash to prevent wear and scratches on paint.",
    prices: { small: 50, large: 65 },
    highlight: false,
  },
  {
    id: "interior",
    name: "Interior Package",
    description:
      "Floor mat and carpet cleaning, vacuuming, surface wipe down, leather conditioning & steam cleaning.",
    prices: { small: 180, large: 200 },
    highlight: false,
  },
  {
    id: "full",
    name: "Full Package",
    description: "Complete interior and exterior detail.",
    prices: { small: 220, large: 250 },
    highlight: true,
  },
] as const;

export const ADDONS = [
  {
    id: "clay",
    name: "Clay Bar Treatment",
    description: "Removes embedded contaminants for a glass-smooth finish.",
  },
  {
    id: "stain",
    name: "Stain Extraction",
    description: "Hot-water extraction lifts stains & eliminates odors.",
  },
] as const;

const allPrices = PACKAGES.flatMap((p) => Object.values(p.prices));
export const PRICE_RANGE = `$${Math.min(...allPrices)}-$${Math.max(...allPrices)}`;

export const SITE_TITLE =
  "Mobile Auto Detailing in Madeira & Cincinnati, OH | Rev & Rinse";

// ── Before & after jobs ──────────────────────────────────────────────────────
// Each job in the Studio can be tagged with the town it was done in and the
// package performed. Those tags become image alt text, captions and structured
// data, which is what makes the gallery count as local content.

const JOB_VEHICLE_NAMES: Record<string, string> = {
  car: "Car",
  suv: "SUV",
  minivan: "Mini van",
};

const JOB_SERVICE_PHRASES: Record<string, string> = {
  exterior: "exterior detail",
  interior: "interior detail",
  full: "full detail",
};

interface JobTags {
  vehicleType?: string;
  service?: string;
  town?: string;
}

/** "SUV interior detail in Blue Ash, OH" — undefined when the job is untagged. */
export function describeJob({ vehicleType, service, town }: JobTags): string | undefined {
  if (!service && !town) return undefined;
  const vehicle = JOB_VEHICLE_NAMES[vehicleType ?? ""] ?? "Vehicle";
  const work = JOB_SERVICE_PHRASES[service ?? ""] ?? "detail";
  return `${vehicle} ${work}${town ? ` in ${town}, OH` : ""}`;
}

/** Short visible label: "Interior Package · Blue Ash". */
export function jobTagline({ service, town }: JobTags): string | undefined {
  const pkg = PACKAGES.find((p) => p.id === service)?.name;
  return [pkg, town].filter(Boolean).join(" · ") || undefined;
}
