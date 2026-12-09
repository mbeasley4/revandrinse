import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  PACKAGES,
  PHONE_DISPLAY,
  SERVICE_AREAS,
  SITE_URL,
  TRAVEL_CHARGE_NOTE,
  VEHICLES,
  describeJob,
  jobTagline,
  smsHref,
} from "@/lib/business";
import { SERVICE_PAGES, getServicePage } from "@/lib/services";
import { getServicePhotos } from "@/lib/servicePhotos";

export const revalidate = 60;
// Only the services listed in lib/services.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const LOCATION = "Madeira & Greater Cincinnati, OH";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  const title = `Mobile ${service.name} in Madeira & Cincinnati, OH`;
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    // `absolute` keeps the brand suffix short so the title isn't cut off in results.
    title: { absolute: `${title} | Rev & Rinse` },
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${title} | Rev & Rinse`,
      description: service.metaDescription,
      images: [{ url: "/images/revandrinse-social.png", width: 1200, height: 630, alt: "Rev & Rinse Auto Detailing" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Rev & Rinse`,
      description: service.metaDescription,
      images: ["/images/revandrinse-social.png"],
    },
  };
}

interface SanityPair {
  _id: string;
  description?: string;
  vehicleType?: string;
  town?: string;
  service?: string;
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
        town,
        service,
        "before": { "url": before.asset->url, "lqip": before.asset->metadata.lqip },
        "after":  { "url": after.asset->url,  "lqip": after.asset->metadata.lqip }
      }`
  );
}

const oswald = { fontFamily: "var(--font-oswald)" };
const bebas = { fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" };
const cardStyle = {
  background: "linear-gradient(160deg, rgba(109,40,217,0.22) 0%, rgba(0,0,0,0.75) 100%)",
  border: "1px solid rgba(168,85,247,0.4)",
  boxShadow: "0 0 40px rgba(109,40,217,0.15), inset 0 1px 0 rgba(168,85,247,0.15)",
};

// Purple glow + faint grid behind a section, matching the homepage sections.
function SectionGlow({ at = "50% 0%" }: { at?: string }) {
  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 80% 60% at ${at}, rgba(109,40,217,0.2) 0%, transparent 70%)` }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(109,40,217,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </>
  );
}

function SectionHeading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <>
      <p className="text-purple-400 text-xs tracking-[0.4em] uppercase mb-2 text-center" style={oswald}>
        {eyebrow}
      </p>
      <h2 className="text-[clamp(2rem,6vw,3.5rem)] text-white leading-none mb-10 text-center text-glow" style={bebas}>
        {children}
      </h2>
    </>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const pkg = PACKAGES.find((p) => p.id === service.packageId);
  const url = `${SITE_URL}/services/${service.slug}`;

  // Show jobs tagged with this package; until jobs are tagged, fall back to the
  // most recent work so the section is never empty.
  const [allPairs, photos] = await Promise.all([getPairs(), getServicePhotos()]);
  const photo = photos[service.slug];
  const fromPrice = pkg ? Math.min(...Object.values(pkg.prices)) : undefined;
  const tagged = pkg ? allPairs.filter((p) => p.service === pkg.id) : [];
  const pairs = (tagged.length > 0 ? tagged : allPairs).slice(0, 3);
  const showingTagged = tagged.length > 0;

  const bookingName = pkg ? pkg.name : service.name;
  const article = /^[AEIOU]/.test(bookingName) ? "an" : "a";
  const bookHref = smsHref(
    `Hi Rev & Rinse! I'd like to book ${article} ${bookingName}. When are you available?`
  );
  const ctaId = service.slug.replace(/-/g, "_");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Mobile ${service.name}`,
        serviceType: service.name,
        description: service.metaDescription,
        url,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: ["Cincinnati, OH", ...SERVICE_AREAS.map((a) => `${a}, OH`)],
        ...(pkg && {
          offers: VEHICLES.map((vehicle) => ({
            "@type": "Offer",
            name: `${pkg.name} — ${vehicle.label}`,
            price: pkg.prices[vehicle.id].toFixed(2),
            priceCurrency: "USD",
            url,
          })),
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ═══════ Hero ═══════ */}
      <section className="relative overflow-hidden">
        {/* Backdrop: the same job photo, blurred and tinted purple */}
        {photo && (
          <Image
            src={photo.backdrop}
            alt=""
            fill
            sizes="100vw"
            className="object-cover scale-110 blur-2xl opacity-35 pointer-events-none"
          />
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 25% 30%, rgba(147,51,234,0.38) 0%, rgba(109,40,217,0.12) 45%, transparent 75%), linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 50%, #000 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div
          className={`relative z-10 max-w-6xl mx-auto px-4 pt-8 pb-12 lg:pb-14 grid grid-cols-1 gap-8 lg:gap-12 items-center ${
            photo ? "lg:grid-cols-[1fr_20rem]" : ""
          }`}
        >
          <div className={`text-center ${photo ? "lg:text-left" : "max-w-3xl mx-auto"}`}>
            <nav aria-label="Breadcrumb" className="mb-5 text-xs tracking-widest uppercase text-white/50" style={oswald}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-purple-300" aria-current="page">{service.name}</span>
            </nav>

            <h1 className="leading-none animate-fade-up" style={bebas}>
              <span className="block text-purple-400 text-xs sm:text-sm tracking-[0.4em] uppercase mb-2 leading-normal" style={oswald}>
                Mobile Auto Detailing
              </span>
              <span className="block text-[clamp(2.75rem,7vw,5rem)] text-white text-glow leading-[0.9]">
                {service.name}
              </span>
              <span className="block mt-3 text-purple-300 text-xs sm:text-sm tracking-[0.25em] uppercase leading-normal" style={oswald}>
                in {LOCATION}
              </span>
            </h1>

            <div
              className={`mt-4 h-px w-40 bg-linear-to-r from-purple-500 to-transparent mx-auto ${photo ? "lg:mx-0" : ""}`}
            />

            <div className="mt-4 flex flex-col gap-2 text-white/80 text-base leading-relaxed" style={oswald}>
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <ul
              className={`mt-5 flex flex-wrap gap-2 justify-center ${photo ? "lg:justify-start" : ""}`}
              style={oswald}
            >
              {[
                fromPrice !== undefined ? `From $${fromPrice}` : "Add-on service",
                "We come to you",
                "7 days a week, by appointment",
              ].map((chip, i) => (
                <li
                  key={chip}
                  className={`px-4 py-1.5 rounded-full text-xs tracking-widest uppercase ${
                    i === 0 ? "bg-purple-600/60 text-white border border-purple-300/60" : "text-purple-100/90"
                  }`}
                  style={i === 0 ? undefined : { background: "rgba(109,40,217,0.2)", border: "1px solid rgba(168,85,247,0.4)" }}
                >
                  {chip}
                </li>
              ))}
            </ul>

            <div className={`mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 ${photo ? "lg:justify-start" : ""}`}>
              <a
                href={bookHref}
                data-cta={`service_${ctaId}_hero`}
                className="btn-glow inline-block bg-purple-700 hover:bg-purple-600 text-white px-9 py-3.5 rounded-full font-semibold tracking-widest uppercase text-sm"
                style={oswald}
              >
                Text Us to Book
              </a>
              <Link
                href="/#quote"
                className="text-purple-300 hover:text-purple-200 text-xs tracking-widest uppercase underline underline-offset-4"
                style={oswald}
              >
                Build a full quote
              </Link>
            </div>
            <p className="mt-3 text-white/50 text-xs tracking-widest" style={oswald}>
              or text {PHONE_DISPLAY}
            </p>
          </div>

          {/* Framed photo from a real job */}
          {photo && (
            <div className="relative mx-auto w-full max-w-64 sm:max-w-72 lg:max-w-none animate-scale-in">
              <div
                className="absolute -inset-6 rounded-[2.5rem] pointer-events-none blur-2xl"
                style={{ background: "radial-gradient(ellipse at center, rgba(147,51,234,0.55) 0%, transparent 70%)" }}
              />
              <div
                className="relative aspect-4/5 rounded-3xl overflow-hidden lg:rotate-2"
                style={{
                  border: "1px solid rgba(192,132,252,0.7)",
                  boxShadow: "0 0 60px rgba(147,51,234,0.45), 0 30px 60px rgba(0,0,0,0.6)",
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="320px"
                  className="object-cover"
                  placeholder={photo.lqip ? "blur" : "empty"}
                  blurDataURL={photo.lqip}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(180deg, rgba(109,40,217,0.18) 0%, transparent 40%, rgba(0,0,0,0.75) 100%)" }}
                />
                <p
                  className="absolute left-4 bottom-4 right-4 text-white text-xs tracking-[0.25em] uppercase flex items-center gap-2"
                  style={oswald}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-300 shrink-0" />
                  Our work · after detailing
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ═══════ What's included ═══════ */}
      <section className="relative py-20 px-4 overflow-hidden" style={{ borderTop: "1px solid rgba(168,85,247,0.2)" }}>
        <SectionGlow />
        <div className="relative z-10 max-w-5xl mx-auto">
          <SectionHeading eyebrow={service.name}>{service.includedHeading}</SectionHeading>
          <ul className="flex flex-wrap justify-center gap-5">
            {service.included.map((item, i) => (
              <li
                key={item.title}
                className="card-glow relative rounded-2xl p-6 pt-7 w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] overflow-hidden"
                style={cardStyle}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-3 right-3 text-7xl leading-none text-purple-400/15 select-none"
                  style={bebas}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-10 h-0.5 bg-linear-to-r from-purple-400 to-transparent mb-4" />
                <h3 className="relative text-purple-300 text-2xl tracking-widest uppercase mb-2 text-glow-sm" style={bebas}>
                  {item.title}
                </h3>
                <p className="relative text-white/75 text-sm leading-relaxed" style={oswald}>
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════ Pricing ═══════ */}
      <section className="relative py-20 px-4 overflow-hidden" style={{ borderTop: "1px solid rgba(168,85,247,0.2)" }}>
        <SectionGlow at="50% 100%" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <SectionHeading eyebrow="What We Charge">{service.name} Pricing</SectionHeading>

          {pkg ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VEHICLES.map((vehicle) => (
                <div key={vehicle.id} className="card-glow rounded-2xl p-8 text-center" style={cardStyle}>
                  <p className="text-white/70 text-sm tracking-widest uppercase mb-2" style={oswald}>
                    {vehicle.label}
                  </p>
                  <p className="text-purple-300 text-7xl leading-none text-glow tabular-nums" style={bebas}>
                    ${pkg.prices[vehicle.id]}
                  </p>
                  <p className="mt-2 text-white/40 text-xs tracking-widest uppercase" style={oswald}>
                    {pkg.name}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl p-8 text-center" style={cardStyle}>
              <p className="text-purple-300 text-3xl leading-none text-glow-sm mb-3" style={bebas}>
                Add-on · Price varies by severity
              </p>
              <p className="text-white/70 text-sm leading-relaxed" style={oswald}>
                {service.name} is added to one of our packages. Text us and we&apos;ll give you a quote.
              </p>
            </div>
          )}

          <div
            className="mt-6 rounded-xl px-6 py-4 text-white/75 text-sm leading-relaxed flex flex-col gap-2"
            style={{ ...oswald, background: "rgba(109,40,217,0.1)", border: "1px solid rgba(168,85,247,0.35)" }}
          >
            <p>
              <span className="text-purple-300 font-semibold">Prices may vary</span> based on excessive pet hair, spot treatment and stain removal, or excessive dirt and debris.
            </p>
            <p>
              <span className="text-purple-300 font-semibold">Travel:</span> {TRAVEL_CHARGE_NOTE}
            </p>
          </div>

          <p className="mt-6 text-center">
            <Link
              href="/#quote"
              className="text-purple-300 hover:text-purple-200 text-xs tracking-widest uppercase underline underline-offset-4"
              style={oswald}
            >
              Compare all packages &amp; add-ons
            </Link>
          </p>
        </div>
      </section>

      {/* ═══════ Recent work ═══════ */}
      {pairs.length > 0 && (
        <section className="py-20 px-4" style={{ borderTop: "1px solid rgba(168,85,247,0.2)" }}>
          <div className="max-w-6xl mx-auto">
            <SectionHeading eyebrow="The Proof">
              {showingTagged ? `${service.name} Results` : "Recent Work"}
            </SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pairs.map((pair, idx) => (
                <BeforeAfterSlider
                  key={pair._id}
                  before={urlFor(pair.before.url).width(800).quality(80).auto("format").url()}
                  after={urlFor(pair.after.url).width(800).quality(80).auto("format").url()}
                  blurBefore={pair.before.lqip}
                  blurAfter={pair.after.lqip}
                  pairNumber={idx + 1}
                  description={pair.description}
                  jobLabel={describeJob(pair)}
                  tagline={jobTagline(pair)}
                />
              ))}
            </div>
            <p className="mt-10 text-center">
              <Link
                href="/before-after"
                className="text-purple-300 hover:text-purple-200 text-xs tracking-widest uppercase underline underline-offset-4"
                style={oswald}
              >
                See all before &amp; afters
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* ═══════ FAQ ═══════ */}
      <section className="py-20 px-4" style={{ borderTop: "1px solid rgba(168,85,247,0.2)" }}>
        <div className="max-w-3xl mx-auto">
          <SectionHeading eyebrow="Got Questions?">{service.name} Questions</SectionHeading>
          <dl className="flex flex-col gap-4">
            {service.faqs.map(({ q, a }) => (
              <div key={q} className="rounded-2xl px-6 py-5" style={cardStyle}>
                <dt className="text-purple-300 text-sm tracking-wide mb-2 text-glow-sm font-semibold" style={oswald}>
                  {q}
                </dt>
                <dd className="text-white/70 text-sm leading-relaxed" style={oswald}>
                  {a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══════ Service area + other services ═══════ */}
      <section className="py-20 px-4 text-center" style={{ borderTop: "1px solid rgba(168,85,247,0.2)" }}>
        <div className="max-w-3xl mx-auto">
          <SectionHeading eyebrow="We Come to You">Where We Offer {service.name}</SectionHeading>
          <ul className="flex flex-wrap justify-center gap-2 mb-16">
            {SERVICE_AREAS.map((town) => (
              <li
                key={town}
                className="px-3 py-1 rounded-full text-xs tracking-widest uppercase text-purple-200/80"
                style={{ ...oswald, background: "rgba(109,40,217,0.18)", border: "1px solid rgba(168,85,247,0.35)" }}
              >
                {town}
              </li>
            ))}
          </ul>

          <p className="text-purple-400 text-xs tracking-[0.4em] uppercase mb-4" style={oswald}>
            Other Services
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {SERVICE_PAGES.filter((s) => s.slug !== service.slug).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-white/70 hover:text-white text-sm tracking-widest uppercase underline underline-offset-4 decoration-purple-500/50"
                  style={oswald}
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden"
        style={{ borderTop: "1px solid rgba(168,85,247,0.3)" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('/images/cta-bg.png')" }}
        />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "rgba(0,0,0,0.84)" }} />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(147,51,234,0.35) 0%, rgba(0,0,0,0) 70%)" }}
        />
        <div className="relative z-10">
          <h2 className="text-[clamp(2.5rem,8vw,5rem)] text-white leading-none mb-6 text-glow" style={bebas}>
            Ready to Book?
          </h2>
          <a
            href={bookHref}
            data-cta={`service_${ctaId}_footer`}
            className="btn-glow inline-block bg-purple-700 hover:bg-purple-600 text-white px-12 py-4 rounded-full font-semibold tracking-widest uppercase text-sm"
            style={oswald}
          >
            Text Us to Book
          </a>
          <p className="mt-4 text-white/40 text-xs tracking-widest" style={oswald}>
            or text {PHONE_DISPLAY}
          </p>
        </div>
      </section>
    </main>
  );
}
