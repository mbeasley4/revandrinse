import Link from "next/link";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { describeJob, jobTagline } from "@/lib/business";

interface SanityPair {
  _id: string;
  description?: string;
  vehicleType?: string;
  town?: string;
  service?: string;
  before: { url: string; lqip?: string };
  after: { url: string; lqip?: string };
}

async function getFeaturedPairs(): Promise<SanityPair[]> {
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
      }[0...3]`
  );
}

const VEHICLE_LABELS: Record<string, string> = {
  car: "Car",
  suv: "SUV",
  minivan: "Mini Van",
};

export default async function BeforeAfter() {
  const pairs = await getFeaturedPairs();

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(147,51,234,0.2) 0%, transparent 60%), radial-gradient(circle at 15% 80%, rgba(109,40,217,0.1) 0%, transparent 40%), radial-gradient(circle at 85% 80%, rgba(109,40,217,0.1) 0%, transparent 40%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(109,40,217,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center px-4 mb-14">
          <p
            className="text-purple-400 text-xs tracking-[0.4em] uppercase mb-3"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            The Proof
          </p>
          <h2
            className="leading-none"
            style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}
          >
            <span className="block text-[clamp(2.5rem,9vw,5.5rem)] text-purple-400 text-glow">
              Before &amp;
            </span>
            <span className="block text-[clamp(2.5rem,9vw,5.5rem)] text-white" style={{ marginTop: "-0.05em" }}>
              After
            </span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-3 mb-4">
            <div className="h-px w-20 bg-linear-to-r from-transparent to-purple-500/70" />
            <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]" />
            <div className="h-px w-20 bg-linear-to-l from-transparent to-purple-500/70" />
          </div>
          <p
            className="text-white/45 text-sm max-w-md mx-auto tracking-wide"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Drag each slider to reveal the transformation. Real results from Rev&nbsp;&amp;&nbsp;Rinse.
          </p>
        </div>

        {/* Sliders grid */}
        {pairs.length > 0 ? (
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            {pairs.map((pair, idx) => (
              <div key={pair._id} className="flex flex-col gap-3">
                <BeforeAfterSlider
                  before={urlFor(pair.before.url).width(800).quality(80).auto("format").url()}
                  after={urlFor(pair.after.url).width(800).quality(80).auto("format").url()}
                  blurBefore={pair.before.lqip}
                  blurAfter={pair.after.lqip}
                  pairNumber={idx + 1}
                  description={pair.description}
                  jobLabel={describeJob(pair)}
                  tagline={jobTagline(pair)}
                />
                {pair.vehicleType && (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400/60" />
                    <span
                      className="text-purple-300/60 text-xs tracking-[0.2em] uppercase"
                      style={{ fontFamily: "var(--font-oswald)" }}
                    >
                      {VEHICLE_LABELS[pair.vehicleType] ?? pair.vehicleType}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto px-4 grid grid-cols-2 gap-1 rounded-xl overflow-hidden"
            style={{ border: "1px solid rgba(109,40,217,0.35)" }}
          >
            <div className="relative h-64 bg-white/5 flex items-center justify-center">
              <span className="text-white/20 text-sm" style={{ fontFamily: "var(--font-oswald)" }}>Before</span>
            </div>
            <div className="relative h-64 bg-white/5 flex items-center justify-center">
              <span className="text-white/20 text-sm" style={{ fontFamily: "var(--font-oswald)" }}>After</span>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/before-after"
            className="btn-glow inline-flex items-center gap-2 px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "var(--font-oswald)",
              background: "linear-gradient(135deg, rgba(109,40,217,0.4), rgba(147,51,234,0.25))",
              border: "1px solid rgba(168,85,247,0.5)",
              color: "rgba(216,180,254,1)",
              boxShadow: "0 0 20px rgba(109,40,217,0.2)",
            }}
          >
            See All Transformations
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
