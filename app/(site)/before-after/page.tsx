import type { Metadata } from "next";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Before & After Auto Detailing Results | Madeira, Ohio",
  description:
    "See real before & after photos from Rev & Rinse Auto Detailing in Madeira, Ohio, organized by vehicle type — cars, SUVs & mini vans. Drag each slider to reveal paint correction, interior cleaning, steam treatment & more across Cincinnati's I-275 corridor.",
  keywords: [
    "before after car detailing",
    "auto detailing results Madeira Ohio",
    "Cincinnati car detailing photos",
    "SUV detailing before after",
    "mini van interior detailing",
    "paint correction before after",
    "interior car detailing results",
    "mobile detailing Cincinnati",
    "car transformation photos",
    "clay bar before after",
    "steam cleaning car interior",
    "carpet shampooing results",
    "Rev and Rinse auto detailing",
    "car detailing near me",
  ],
  alternates: {
    canonical: "https://revandrinse.com/before-after",
  },
  openGraph: {
    title: "Before & After Auto Detailing Results | Rev & Rinse",
    description:
      "Real car, SUV & mini van detailing transformations from Rev & Rinse in Madeira, Ohio. Drag each slider to see exterior, interior & paint correction results across the Cincinnati area.",
    url: "https://revandrinse.com/before-after",
    images: [
      {
        url: "/images/revandrinse-social.png",
        width: 1200,
        height: 630,
        alt: "Rev & Rinse Auto Detailing Before & After Results — Madeira, Ohio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Before & After Auto Detailing Results | Rev & Rinse",
    description:
      "Real car, SUV & mini van detailing transformations in Madeira, Ohio. See the difference for yourself.",
    images: ["/images/revandrinse-social.png"],
  },
};

// ── Vehicle sections: order mirrors the pricing page (Cars → SUV → Mini Van) ──
const VEHICLE_SECTIONS = [
  {
    value: "car",
    id: "cars",
    label: "Cars",
    tagline: "Sedans, coupes & hatchbacks brought back to showroom shine.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
        <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h.5A1.5 1.5 0 0 1 21 12.5V17a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1H4a1 1 0 0 1-1-1v-4.5A1.5 1.5 0 0 1 4.5 11H5zm2.1-.5h9.8l-1-3a.5.5 0 0 0-.48-.5H8.58a.5.5 0 0 0-.48.5l-1 3zM6.5 15.5A1.25 1.25 0 1 0 6.5 13a1.25 1.25 0 0 0 0 2.5zm11 0A1.25 1.25 0 1 0 17.5 13a1.25 1.25 0 0 0 0 2.5z" />
      </svg>
    ),
  },
  {
    value: "suv",
    id: "suv",
    label: "SUVsI w",
    tagline: "Bigger cabins, bigger results — every seat row spotless.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
        <path d="M3 12l1-5A2 2 0 0 1 6 5.5h12A2 2 0 0 1 20 7l1 5h.2A1.8 1.8 0 0 1 23 13.8V17a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1H3a1 1 0 0 1-1-1v-3.2A1.8 1.8 0 0 1 2.8 12H3zm2.2-.5h13.6l-.78-3.9A.6.6 0 0 0 17.4 7H6.6a.6.6 0 0 0-.59.6L5.2 11.5zM6 16a1.3 1.3 0 1 0 0-2.6A1.3 1.3 0 0 0 6 16zm12 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z" />
      </svg>
    ),
  },
  {
    value: "minivan",
    id: "mini-van",
    label: "Mini Vans",
    tagline: "Family haulers de-crumbed, de-stained & deep cleaned.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
        <path d="M2 13l.8-6A2 2 0 0 1 4.8 5h13.6A2.5 2.5 0 0 1 21 7.4L22 13v4a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1H3a1 1 0 0 1-1-1v-4zm2.3-.5H11V7H5.1a.6.6 0 0 0-.6.55L4.3 12.5zM13 12.5h6.6l-.86-4.85A1 1 0 0 0 17.76 7H13v5.5zM6 16.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6zm12 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z" />
      </svg>
    ),
  },
] as const;

type VehicleValue = (typeof VEHICLE_SECTIONS)[number]["value"];

interface SanityPair {
  _id: string;
  description?: string;
  vehicleType?: VehicleValue;
  before: { url: string; lqip?: string };
  after: { url: string; lqip?: string };
}

async function getPairs(): Promise<SanityPair[]> {
  return client.fetch(
    `*[_type == "beforeAfterPair" && defined(before) && defined(after)]
      | order(vehicleType asc, order asc) {
        _id,
        description,
        vehicleType,
        "before": { "url": before.asset->url, "lqip": before.asset->metadata.lqip },
        "after":  { "url": after.asset->url,  "lqip": after.asset->metadata.lqip }
      }`
  );
}

const faqs = [
  {
    q: "How long does a full detail take?",
    a: "Most full interior + exterior details take 3–5 hours depending on vehicle size and condition. We come to you — no drop-off needed.",
  },
  {
    q: "Do you service my area?",
    a: "We're mobile and serve Madeira, Blue Ash, Montgomery, Hyde Park, Anderson Township, and the broader I-275 corridor. Text us and we'll confirm.",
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

export default async function BeforeAfterPage() {
  const pairs = await getPairs();

  const grouped = VEHICLE_SECTIONS.map((section) => ({
    ...section,
    items: pairs.filter((p) => (p.vehicleType ?? "car") === section.value),
  })).filter((section) => section.items.length > 0);

  let runningIndex = 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": "https://revandrinse.com/#business",
        "name": "Rev & Rinse Auto Detailing",
        "url": "https://revandrinse.com",
        "telephone": "+15134322052",
        "image": "https://revandrinse.com/images/revandrinse-social.png",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Madeira",
          "addressRegion": "OH",
          "postalCode": "45243",
          "addressCountry": "US",
        },
        "areaServed": [
          "Madeira, OH",
          "Cincinnati, OH",
          "Blue Ash, OH",
          "Montgomery, OH",
          "Hyde Park, OH",
          "Anderson Township, OH",
          "I-275 Corridor",
        ],
        "sameAs": [
          "https://www.instagram.com/revandrinseauto",
          "https://www.facebook.com/revandrinseauto",
          "https://www.tiktok.com/@revandrinseauto",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://revandrinse.com" },
          { "@type": "ListItem", "position": 2, "name": "Before & After", "item": "https://revandrinse.com/before-after" },
        ],
      },
      {
        "@type": "ImageGallery",
        "name": "Rev & Rinse Before & After Detailing Results",
        "description":
          "Before and after auto detailing transformations by Rev & Rinse Auto Detailing in Madeira, Ohio, organized by vehicle type: cars, SUVs, and mini vans.",
        "url": "https://revandrinse.com/before-after",
        "about": grouped.map((g) => `${g.label} detailing`),
        "hasPart": grouped.map((section) => ({
          "@type": "ImageGallery",
          "name": `${section.label} Detailing Before & After`,
          "associatedMedia": section.items.map((item) => ({
            "@type": "ImageObject",
            "contentUrl": item.after.url,
            "caption": item.description
              ? `${section.label} — ${item.description} (after detailing)`
              : `${section.label} after detailing by Rev & Rinse`,
          })),
        })),
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-black text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ═══════ HERO HEADER ═══════ */}
      <div className="relative pt-16 pb-12 text-center px-4 overflow-hidden">
        {/* Dramatic purple aurora behind the header */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 20%, rgba(147,51,234,0.25) 0%, rgba(109,40,217,0.08) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 20% 50%, rgba(168,85,247,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(109,40,217,0.1) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10">
          <p
            className="text-purple-400 text-xs tracking-[0.4em] uppercase mb-3 animate-fade-up"
            style={{ fontFamily: "var(--font-oswald)", animationDelay: "0.1s" }}
          >
            Real Results, Real Rides
          </p>
          <h1
            className="leading-none"
            style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}
          >
            <span
              className="block text-[clamp(3.5rem,14vw,8rem)] text-purple-400 text-glow animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Before &amp;
            </span>
            <span
              className="block text-[clamp(3.5rem,14vw,8rem)] text-white animate-fade-up"
              style={{ marginTop: "-0.08em", animationDelay: "0.3s" }}
            >
              After
            </span>
          </h1>

          {/* Animated divider */}
          <div className="flex items-center justify-center gap-3 mt-4 mb-4 animate-divider-expand" style={{ animationDelay: "0.5s" }}>
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-purple-500" />
            <span className="text-purple-400 text-shimmer text-xs">✦</span>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-purple-500" />
          </div>

          <p
            className="text-white/50 text-sm max-w-lg mx-auto tracking-wide animate-fade-up"
            style={{ fontFamily: "var(--font-oswald)", animationDelay: "0.6s" }}
          >
            Drag each slider to reveal the transformation. Real results from Rev&nbsp;&amp;&nbsp;Rinse, grouped by vehicle type.
          </p>
          <p
            className="mt-2 text-white/25 text-xs tracking-widest animate-fade-up"
            style={{ fontFamily: "var(--font-oswald)", animationDelay: "0.7s" }}
          >
            Madeira · Blue Ash · Montgomery · Hyde Park · Anderson Township · Cincinnati, OH
          </p>

          {/* ── Jump nav pills ── */}
          {grouped.length > 1 && (
            <nav
              className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-up"
              aria-label="Jump to vehicle type"
              style={{ animationDelay: "0.8s" }}
            >
              {grouped.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group relative flex items-center gap-2.5 rounded-full px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-white/80 hover:text-white transition-all duration-300 hover:scale-105"
                  style={{
                    fontFamily: "var(--font-oswald)",
                    background: "linear-gradient(145deg, rgba(109,40,217,0.25), rgba(0,0,0,0.5))",
                    border: "1px solid rgba(168,85,247,0.4)",
                    boxShadow: "0 0 20px rgba(109,40,217,0.15)",
                  }}
                >
                  <span className="w-5 h-5 text-purple-300 group-hover:text-purple-200 transition-colors drop-shadow-[0_0_6px_rgba(168,85,247,0.6)]">
                    {section.icon}
                  </span>
                  {section.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* ═══════ VEHICLE SECTIONS ═══════ */}
      {grouped.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 pb-20 text-center py-20">
          <p
            className="text-white/30 text-sm tracking-widest uppercase"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Photos coming soon — check back after your first detail!
          </p>
        </div>
      ) : (
        grouped.map((section, sIndex) => (
          <section
            key={section.id}
            id={section.id}
            aria-label={`${section.label} before and after detailing results`}
            className="relative scroll-mt-28 py-20"
          >
            {/* Section background — alternating dramatic gradients */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  sIndex % 2 === 0
                    ? "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(147,51,234,0.18) 0%, transparent 55%), radial-gradient(circle at 10% 80%, rgba(109,40,217,0.08) 0%, transparent 40%)"
                    : "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(147,51,234,0.16) 0%, transparent 55%), radial-gradient(circle at 90% 20%, rgba(109,40,217,0.08) 0%, transparent 40%)",
              }}
            />

            {/* Grid overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(109,40,217,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,0.06) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
                maskImage: "linear-gradient(to bottom, transparent 5%, black 20%, black 80%, transparent 95%)",
              }}
            />

            {/* Top edge glow line */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
              style={{
                width: "80%",
                background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.5) 30%, rgba(168,85,247,0.8) 50%, rgba(168,85,247,0.5) 70%, transparent)",
                boxShadow: "0 0 15px rgba(168,85,247,0.4), 0 0 40px rgba(109,40,217,0.2)",
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4">
              {/* ── Section header ── */}
              <div className="flex flex-col items-center text-center mb-16">
                {/* Vehicle icon with animated glow */}
                <div
                  className="w-20 h-20 mb-5 p-4 rounded-2xl text-purple-300 animate-glow-pulse"
                  style={{
                    background: "linear-gradient(160deg, rgba(147,51,234,0.35) 0%, rgba(0,0,0,0.7) 100%)",
                    border: "1px solid rgba(168,85,247,0.5)",
                  }}
                >
                  {section.icon}
                </div>

                {/* Section number badge */}
                <span
                  className="text-purple-500/50 text-xs tracking-[0.5em] uppercase mb-2"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  0{sIndex + 1}
                </span>

                <h2
                  className="text-[clamp(2.75rem,9vw,5.5rem)] text-white leading-none text-glow"
                  style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.06em" }}
                >
                  {section.label}
                </h2>

                {/* Wide gradient divider */}
                <div className="mt-4 mb-5 flex items-center gap-4 w-64">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent to-purple-500/70" />
                  <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]" />
                  <div className="flex-1 h-px bg-gradient-to-l from-transparent to-purple-500/70" />
                </div>

                <p
                  className="text-white/50 text-sm max-w-md tracking-wide"
                  style={{ fontFamily: "var(--font-oswald)" }}
                >
                  {section.tagline}
                </p>

              </div>

              {/* ── Slider grid ── */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {section.items.map((pair, pairIdx) => {
                  runningIndex += 1;
                  return (
                    <div
                      key={pair._id}
                      className="animate-fade-up"
                      style={{ animationDelay: `${pairIdx * 0.12}s` }}
                    >
                      <BeforeAfterSlider
                        before={urlFor(pair.before.url).width(900).quality(80).auto("format").url()}
                        after={urlFor(pair.after.url).width(900).quality(80).auto("format").url()}
                        blurBefore={pair.before.lqip}
                        blurAfter={pair.after.lqip}
                        pairNumber={runningIndex}
                        description={pair.description}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom edge glow */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
              style={{
                width: "60%",
                background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.3) 50%, transparent)",
              }}
            />
          </section>
        ))
      )}

      {/* ═══════ FAQ ═══════ */}
      <section
        className="relative max-w-3xl mx-auto px-4 pt-12 pb-20"
        aria-label="Frequently asked questions about auto detailing"
      >
        <div
          className="absolute inset-0 pointer-events-none -z-10"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% 30%, rgba(109,40,217,0.08) 0%, transparent 70%)",
          }}
        />
        <p
          className="text-purple-400 text-xs tracking-[0.4em] uppercase mb-2 text-center"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Got Questions?
        </p>
        <h2
          className="text-[clamp(2rem,6vw,3.5rem)] text-white leading-none mb-10 text-center text-glow"
          style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}
        >
          Common Questions
        </h2>
        <dl className="flex flex-col gap-4">
          {faqs.map(({ q, a }) => (
            <div
              key={q}
              className="group rounded-xl px-6 py-5 transition-all duration-300 hover:scale-[1.01]"
              style={{
                background: "linear-gradient(145deg, rgba(109,40,217,0.12) 0%, rgba(0,0,0,0.5) 100%)",
                border: "1px solid rgba(168,85,247,0.2)",
              }}
            >
              <dt
                className="text-white text-sm tracking-wide mb-2 group-hover:text-purple-200 transition-colors"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                {q}
              </dt>
              <dd
                className="text-white/50 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-oswald)" }}
              >
                {a}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ═══════ CTA ═══════ */}
      <div
        className="relative py-28 text-center overflow-hidden"
        style={{ borderTop: "1px solid rgba(168,85,247,0.3)" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('/images/cta-bg.png')" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "rgba(0,0,0,0.86)" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(147,51,234,0.35) 0%, rgba(0,0,0,0) 70%)" }}
        />

        <div className="relative z-10">
          <p
            className="text-purple-300 text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Book Your Detail
          </p>
          <p
            className="leading-none mb-4"
            style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}
          >
            <span className="block text-[clamp(2.5rem,8vw,6.5rem)] text-white">
              Ready to Transform
            </span>
            <span className="block text-[clamp(3rem,12vw,9rem)] text-white text-glow">
              Your Ride?
            </span>
          </p>

          <p
            className="text-white/40 text-sm max-w-md mx-auto mb-8 tracking-wide"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Text us today and see your vehicle in our next before &amp; after gallery.
          </p>

          <a
            href="sms:+15134322052"
            className="btn-glow inline-block bg-purple-700 hover:bg-purple-600 text-white px-16 py-5 rounded-full font-semibold tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "var(--font-oswald)",
              boxShadow: "0 0 30px rgba(147,51,234,0.4), 0 0 60px rgba(109,40,217,0.2)",
            }}
          >
            Text Us to Book
          </a>
          <p
            className="mt-6 text-purple-400 text-xl md:text-2xl tracking-widest"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            (513) 432-2052
          </p>
        </div>
      </div>
    </main>
  );
}
