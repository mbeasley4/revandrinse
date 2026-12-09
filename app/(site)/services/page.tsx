import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PACKAGES, SITE_URL } from "@/lib/business";
import { SERVICE_PAGES } from "@/lib/services";
import { getServicePhotos } from "@/lib/servicePhotos";

export const revalidate = 60;

const url = `${SITE_URL}/services`;
const title = "Mobile Auto Detailing Services in Madeira & Cincinnati, OH";
const description =
  "Mobile auto detailing services in Madeira & Greater Cincinnati, OH: interior detailing, exterior detailing, full details, clay bar treatment & stain extraction — done at your home or office.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Rev & Rinse` },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    title: `${title} | Rev & Rinse`,
    description,
    images: [{ url: "/images/revandrinse-social.png", width: 1200, height: 630, alt: "Rev & Rinse Auto Detailing" }],
  },
};

const oswald = { fontFamily: "var(--font-oswald)" };
const bebas = { fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Rev & Rinse Auto Detailing services",
      itemListElement: SERVICE_PAGES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: `${url}/${s.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: url },
      ],
    },
  ],
};

export default async function ServicesIndex() {
  const photos = await getServicePhotos();

  return (
    <main className="bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ═══════ Hero ═══════ */}
      <section className="relative px-4 pt-20 pb-24 text-center overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 50% 35%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.35) 60%, transparent 100%), linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 55%, #000 100%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="leading-none animate-fade-up" style={bebas}>
            <span className="block text-purple-400 text-xs sm:text-sm tracking-[0.4em] uppercase mb-3 leading-normal" style={oswald}>
              Mobile Auto Detailing
            </span>
            <span className="block text-[clamp(3.5rem,13vw,8rem)] leading-[0.9]">
              <span className="text-purple-400 text-glow">Our </span>
              <span className="text-white">Services</span>
            </span>
            <span className="block mt-4 text-purple-300 text-sm sm:text-base tracking-[0.25em] uppercase leading-normal" style={oswald}>
              in Madeira &amp; Greater Cincinnati, OH
            </span>
          </h1>
          <div className="mt-6 mx-auto h-px w-56 bg-linear-to-r from-transparent via-purple-500 to-transparent" />
          <p className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed" style={oswald}>
            Three packages and two add-ons, all done at your home or office. Pick a service to see what&apos;s included and what it costs.
          </p>
        </div>
      </section>

      {/* ═══════ Service cards ═══════ */}
      <section className="relative px-4 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(109,40,217,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto">
          <ul className="flex flex-wrap justify-center gap-6 text-left">
            {SERVICE_PAGES.map((service) => {
              const pkg = PACKAGES.find((p) => p.id === service.packageId);
              const from = pkg ? Math.min(...Object.values(pkg.prices)) : undefined;
              const photo = photos[service.slug];
              return (
                <li key={service.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group card-glow rounded-2xl h-full flex flex-col overflow-hidden"
                    style={{
                      background: "linear-gradient(160deg, rgba(109,40,217,0.22) 0%, rgba(0,0,0,0.75) 100%)",
                      border: "1px solid rgba(168,85,247,0.4)",
                      boxShadow: "0 0 40px rgba(109,40,217,0.15), inset 0 1px 0 rgba(168,85,247,0.15)",
                    }}
                  >
                    <div className="relative aspect-4/3 overflow-hidden">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          placeholder={photo.lqip ? "blur" : "empty"}
                          blurDataURL={photo.lqip}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-purple-950" />
                      )}
                      <div
                        className="absolute inset-0"
                        style={{ background: "linear-gradient(180deg, rgba(109,40,217,0.25) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.9) 100%)" }}
                      />
                      <span
                        className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] tracking-widest uppercase text-white ${
                          from !== undefined ? "bg-purple-600/80 border border-purple-300/60" : "bg-black/60 border border-purple-400/50"
                        }`}
                        style={oswald}
                      >
                        {from !== undefined ? `From $${from}` : "Add-on"}
                      </span>
                      <h2 className="absolute left-5 right-5 bottom-3 text-white text-3xl tracking-widest uppercase text-glow" style={bebas}>
                        {service.name}
                      </h2>
                    </div>
                    <div className="p-5 flex flex-col gap-4 flex-1">
                      <p className="text-white/75 text-sm leading-relaxed flex-1" style={oswald}>
                        {service.summary}
                      </p>
                      <p className="text-purple-300 group-hover:text-purple-200 text-xs tracking-widest uppercase" style={oswald}>
                        See what&apos;s included <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-14 text-center">
            <Link
              href="/#quote"
              className="btn-glow inline-block bg-purple-700 hover:bg-purple-600 text-white px-10 py-4 rounded-full font-semibold tracking-widest uppercase text-sm"
              style={oswald}
            >
              Build Your Quote
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
