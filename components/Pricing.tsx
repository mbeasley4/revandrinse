import QuoteBuilder from "./QuoteBuilder";
import { TRAVEL_CHARGE_NOTE } from "@/lib/business";

export default function Pricing() {
  return (
    <section
      className="py-24 text-center relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(109,40,217,0.18) 0%, #000 70%)",
      }}
    >
      {/* subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(109,40,217,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10">
        <p
          className="text-purple-400 text-sm tracking-[0.35em] uppercase mb-2"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          What We Charge
        </p>
        <h2
          className="text-[clamp(2.5rem,8vw,5rem)] text-white leading-none mb-4 text-glow"
          style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}
        >
          Pricing
        </h2>
        <p
          className="text-white/60 text-sm tracking-wide mb-10 px-4"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Build your detail, then text us the quote in one tap.
        </p>

        <QuoteBuilder />

        {/* Disclaimer */}
        <div className="max-w-2xl mx-auto px-4 mt-12">
          <div
            className="flex gap-3 items-start rounded-xl px-6 py-4 text-left"
            style={{
              background: "rgba(109,40,217,0.1)",
              border: "1px solid rgba(168,85,247,0.35)",
              boxShadow: "0 0 20px rgba(109,40,217,0.1)",
            }}
          >
            <span className="text-purple-400 text-lg leading-none mt-0.5 shrink-0">⚠</span>
            <div
              className="text-white/75 text-sm leading-relaxed flex flex-col gap-2"
              style={{ fontFamily: "var(--font-oswald)" }}
            >
              <p>
                <span className="text-purple-300 font-semibold">Prices may vary</span> based on excessive pet hair, spot treatment and stain removal, or excessive dirt and debris.
              </p>
              <p>
                <span className="text-purple-300 font-semibold">Weather permitting:</span> depending on the weather on the day of your appointment, we may recommend an interior package.
              </p>
              <p>
                <span className="text-purple-300 font-semibold">Travel:</span> {TRAVEL_CHARGE_NOTE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
