"use client";

import { useState } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import { VEHICLES, PACKAGES, ADDONS, PHONE_DISPLAY, smsHref as buildSmsHref } from "@/lib/business";

type VehicleId = (typeof VEHICLES)[number]["id"];
type PackageId = (typeof PACKAGES)[number]["id"];
type AddonId = (typeof ADDONS)[number]["id"];

const oswald = { fontFamily: "var(--font-oswald)" };
const bebas = { fontFamily: "var(--font-bebas)", letterSpacing: "0.04em" };

const focusRing =
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-purple-300";

function StepLabel({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <legend
      className="text-purple-400 text-[11px] tracking-[0.25em] uppercase mb-3 flex items-center gap-2"
      style={oswald}
    >
      <span className="w-5 h-5 rounded-full bg-purple-600/40 border border-purple-400/50 text-purple-100 text-[10px] flex items-center justify-center tracking-normal">
        {step}
      </span>
      {children}
    </legend>
  );
}

export default function QuoteBuilder() {
  const [vehicleId, setVehicleId] = useState<VehicleId>("small");
  const [packageId, setPackageId] = useState<PackageId>("full");
  const [addonIds, setAddonIds] = useState<AddonId[]>([]);
  const [copied, setCopied] = useState(false);

  const vehicle = VEHICLES.find((v) => v.id === vehicleId)!;
  const pkg = PACKAGES.find((p) => p.id === packageId)!;
  const addons = ADDONS.filter((a) => addonIds.includes(a.id));
  const price = pkg.prices[vehicleId];

  const addonText =
    addons.length > 0 ? `, plus ${addons.map((a) => a.name).join(" and ")}` : "";
  const article = /^[AEIOU]/.test(pkg.name) ? "an" : "a";
  const message = `Hi Rev & Rinse! I'd like to book ${article} ${pkg.name} ($${price}) for my ${vehicle.inMessage}${addonText}. When are you available?`;
  const smsHref = buildSmsHref(message);

  const quoteDetails = {
    quote_vehicle: vehicle.label,
    quote_package: pkg.name,
    quote_addons: addons.map((a) => a.name).join(", ") || "none",
    quote_price: price,
  };

  const track = (event: string, extra: Record<string, unknown> = {}) =>
    sendGTMEvent({ event, ...quoteDetails, ...extra });

  const toggleAddon = (id: AddonId) => {
    const next = addonIds.includes(id)
      ? addonIds.filter((a) => a !== id)
      : [...addonIds, id];
    setAddonIds(next);
    sendGTMEvent({
      event: "quote_select",
      quote_field: "addons",
      quote_value: ADDONS.filter((a) => next.includes(a.id)).map((a) => a.name).join(", ") || "none",
    });
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      track("quote_copy");
    } catch {
      // Clipboard unavailable (e.g. insecure context) — the message is still
      // visible on screen for the visitor to select by hand.
    }
  };

  return (
    <div
      className="max-w-5xl mx-auto px-4 text-left"
      id="quote"
    >
      <div
        className="rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[1fr_minmax(0,21rem)] gap-8"
        style={{
          background:
            "linear-gradient(160deg, rgba(109,40,217,0.22) 0%, rgba(0,0,0,0.75) 100%)",
          border: "1px solid rgba(168,85,247,0.4)",
          boxShadow:
            "0 0 40px rgba(109,40,217,0.15), inset 0 1px 0 rgba(168,85,247,0.15)",
        }}
      >
        {/* Choices */}
        <div className="flex flex-col gap-7 min-w-0">
          <fieldset>
            <StepLabel step={1}>Your vehicle</StepLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VEHICLES.map((v) => {
                const selected = v.id === vehicleId;
                return (
                  <label
                    key={v.id}
                    className={`cursor-pointer rounded-lg px-4 py-3 text-sm tracking-wide text-center transition-colors ${focusRing} ${
                      selected
                        ? "bg-purple-700/40 border border-purple-400/70 text-white font-semibold"
                        : "border border-white/15 text-white/70 hover:border-purple-400/40 hover:text-white"
                    }`}
                    style={oswald}
                  >
                    <input
                      type="radio"
                      name="quote-vehicle"
                      className="sr-only"
                      checked={selected}
                      onChange={() => {
                        setVehicleId(v.id);
                        sendGTMEvent({
                          event: "quote_select",
                          quote_field: "vehicle",
                          quote_value: v.label,
                        });
                      }}
                    />
                    {v.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <StepLabel step={2}>Your package</StepLabel>
            <div className="flex flex-col gap-2">
              {PACKAGES.map((p) => {
                const selected = p.id === packageId;
                return (
                  <label
                    key={p.id}
                    className={`cursor-pointer flex items-center justify-between gap-3 rounded-lg px-4 py-3 transition-colors ${focusRing} ${
                      selected
                        ? "bg-purple-700/40 border border-purple-400/70"
                        : "border border-white/15 hover:border-purple-400/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="quote-package"
                      className="sr-only"
                      checked={selected}
                      onChange={() => {
                        setPackageId(p.id);
                        sendGTMEvent({
                          event: "quote_select",
                          quote_field: "package",
                          quote_value: p.name,
                        });
                      }}
                    />
                    <span
                      className={`text-sm tracking-wide flex flex-wrap items-center gap-2 ${
                        selected ? "text-white font-semibold" : "text-white/70"
                      }`}
                      style={oswald}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          selected ? "border-purple-300" : "border-white/30"
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-purple-300" />}
                      </span>
                      {p.name}
                      {p.highlight && (
                        <span className="text-[10px] bg-purple-600/50 text-purple-200 px-2 py-0.5 rounded-full uppercase tracking-widest font-normal">
                          Best Value
                        </span>
                      )}
                    </span>
                    <span
                      className={`font-bold tabular-nums text-xl ${
                        selected ? "text-purple-300 text-glow-sm" : "text-white"
                      }`}
                      style={bebas}
                    >
                      ${p.prices[vehicleId]}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <StepLabel step={3}>Add-ons (optional)</StepLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ADDONS.map((a) => {
                const selected = addonIds.includes(a.id);
                return (
                  <label
                    key={a.id}
                    className={`cursor-pointer flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${focusRing} ${
                      selected
                        ? "bg-purple-700/40 border border-purple-400/70"
                        : "border border-dashed border-purple-400/30 hover:border-purple-400/60"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={selected}
                      onChange={() => toggleAddon(a.id)}
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 text-[11px] leading-none ${
                        selected
                          ? "border-purple-300 bg-purple-500/60 text-white"
                          : "border-white/30"
                      }`}
                    >
                      {selected && "✓"}
                    </span>
                    <span className="flex flex-col" style={oswald}>
                      <span className={`text-sm ${selected ? "text-white font-semibold" : "text-white/80"}`}>
                        {a.name}
                      </span>
                      <span className="text-purple-400/70 text-xs italic">
                        price varies by severity
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Summary */}
        <div
          className="rounded-xl p-5 flex flex-col gap-4 self-start w-full"
          style={{
            background: "rgba(0,0,0,0.45)",
            border: "1px solid rgba(168,85,247,0.3)",
          }}
        >
          <div className="flex items-end justify-between gap-3">
            <div style={oswald}>
              <p className="text-purple-400 text-[11px] tracking-[0.25em] uppercase mb-1">
                Your quote
              </p>
              <p className="text-white text-sm">{pkg.name}</p>
              <p className="text-white/50 text-xs">{vehicle.label}</p>
            </div>
            <p
              className="text-purple-300 text-5xl leading-none text-glow-sm tabular-nums"
              style={bebas}
              aria-live="polite"
            >
              ${price}
            </p>
          </div>

          {addons.length > 0 && (
            <p className="text-white/60 text-xs" style={oswald}>
              + {addons.map((a) => a.name).join(", ")} — priced on inspection
            </p>
          )}

          <div>
            <p className="text-white/40 text-[11px] tracking-widest uppercase mb-2" style={oswald}>
              Your message
            </p>
            <p
              className="rounded-2xl rounded-br-sm bg-purple-700/50 border border-purple-400/30 text-white text-sm leading-relaxed px-4 py-3 wrap-break-word"
              style={oswald}
            >
              {message}
            </p>
          </div>

          <a
            href={smsHref}
            data-cta="quote_builder_text"
            onClick={() => track("quote_submit")}
            className="btn-glow block text-center bg-purple-700 hover:bg-purple-600 text-white px-6 py-4 rounded-full font-semibold tracking-widest uppercase text-sm"
            style={oswald}
          >
            Text Us This Quote
          </a>

          <div className="text-center" style={oswald}>
            <button
              type="button"
              onClick={copyMessage}
              className="text-purple-300 hover:text-purple-200 text-xs tracking-widest uppercase underline underline-offset-4 cursor-pointer"
            >
              {copied ? "Copied ✓" : "Copy message instead"}
            </button>
            <p className="text-white/40 text-xs mt-2">
              On a computer? Copy it and text {PHONE_DISPLAY}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
