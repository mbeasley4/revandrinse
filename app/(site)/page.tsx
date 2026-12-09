import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import BeforeAfter from "@/components/BeforeAfter";
import BookingForm from "@/components/BookingForm";
import Map from "@/components/Map";
import FAQ from "@/components/FAQ";
import {
  ADDONS,
  PACKAGES,
  PRICE_RANGE,
  SERVICE_AREAS,
  SERVICE_AREA_ANSWER,
  SITE_TITLE,
  VEHICLES,
} from "@/lib/business";

export const metadata: Metadata = {
  // `absolute` skips the root layout's "%s | Rev & Rinse Auto Detailing" template,
  // which was appending the brand a second time.
  title: { absolute: SITE_TITLE },
  description:
    "Professional mobile auto detailing in Madeira, Ohio & the Greater Cincinnati area. Exterior wash, interior detail, steam cleaning, clay bar treatment & carpet shampooing. Text us to book.",
  alternates: {
    canonical: "https://www.revandrinseauto.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

// FAQ content mirrors the on-page <FAQ /> component so the structured data
// matches what users actually read (Google requirement + AEO accuracy).
const homeFaqs = [
  {
    q: "How long does a full detail take?",
    a: "Most full interior + exterior details take 3–5 hours depending on vehicle size and condition. We come to you — no drop-off needed.",
  },
  {
    q: "Do you service my area?",
    a: SERVICE_AREA_ANSWER,
  },
  {
    q: "What's included in an interior detail?",
    a: "Deep vacuuming, surface wipe-down, leather conditioning, carpet shampooing with hot-water extraction, and steam cleaning of all hard surfaces.",
  },
  {
    q: "What does a clay bar treatment do?",
    a: "It removes embedded contaminants — fallout, rail dust, road tar — that washing can't reach, leaving a glass-smooth surface ready for polish or wax.",
  },
];

// One priced offer per package and vehicle size, generated from the same data
// the on-page quote picker uses, so the markup can never disagree with the page.
const packageOffers = PACKAGES.flatMap((pkg) =>
  VEHICLES.map((vehicle) => ({
    "@type": "Offer",
    name: `${pkg.name} — ${vehicle.label}`,
    price: pkg.prices[vehicle.id].toFixed(2),
    priceCurrency: "USD",
    itemOffered: {
      "@type": "Service",
      name: pkg.name,
      description: pkg.description,
    },
  }))
);

// Add-ons are priced by severity on inspection, so they carry no fixed price.
const addonOffers = ADDONS.map((addon) => ({
  "@type": "Offer",
  itemOffered: {
    "@type": "Service",
    name: addon.name,
    description: addon.description,
  },
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutomotiveBusiness",
      // Stable @id lets every other page reference this single business entity —
      // important for GEO/entity resolution across the site.
      "@id": "https://www.revandrinseauto.com/#business",
      name: "Rev & Rinse Auto Detailing",
      alternateName: "Rev and Rinse Auto Detailing",
      description:
        "Professional mobile auto detailing serving Madeira, Ohio and the Greater Cincinnati area along the I-275 corridor. We detail cars, SUVs, and mini vans at your home or office.",
      url: "https://www.revandrinseauto.com",
      telephone: "+15134322052",
      priceRange: PRICE_RANGE,
      image: "https://www.revandrinseauto.com/images/revandrinse-social.png",
      logo: "https://www.revandrinseauto.com/images/revrinse-logo.png",
      currenciesAccepted: "USD",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madeira",
        addressRegion: "OH",
        postalCode: "45243",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 39.1929,
        longitude: -84.3549,
      },
      areaServed: [
        "Cincinnati, OH",
        ...SERVICE_AREAS.map((a) => `${a}, OH`),
        {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 39.1929,
          longitude: -84.3549,
        },
        geoRadius: "32000",
        description: "Greater Cincinnati area along the I-275 corridor",
        },
      ],
      openingHoursSpecification: [
        {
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
          opens: "08:00",
          closes: "18:00",
          description: "By appointment, 7 days a week",
        },
      ],
      sameAs: [
        "https://www.instagram.com/revandrinseauto",
        "https://www.facebook.com/revandrinseauto",
        "https://www.tiktok.com/@revandrinseauto",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Auto Detailing Services",
        itemListElement: [...packageOffers, ...addonOffers],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.revandrinseauto.com/#website",
      url: "https://www.revandrinseauto.com",
      name: "Rev & Rinse Auto Detailing",
      publisher: { "@id": "https://www.revandrinseauto.com/#business" },
    },
    {
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="bg-black text-white">
        <Hero />
        <Services />
        <Pricing />
        <BeforeAfter />
        <FAQ />
        <Map />
      </main>
    </>
  );
}
