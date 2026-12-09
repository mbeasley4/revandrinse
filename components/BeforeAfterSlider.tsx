"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";

interface Props {
  before: string;
  after: string;
  pairNumber: number;
  description?: string;
  /** What the job was, e.g. "SUV interior detail in Blue Ash, OH". Used as alt text. */
  jobLabel?: string;
  /** Short visible tag, e.g. "Interior Package · Blue Ash". */
  tagline?: string;
  blurBefore?: string;
  blurAfter?: string;
}

export default function BeforeAfterSlider({
  before,
  after,
  pairNumber,
  description,
  jobLabel,
  tagline,
  blurBefore,
  blurAfter,
}: Props) {
  const [slider, setSlider] = useState(50);
  const [active, setActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const { left, width } = el.getBoundingClientRect();
    setSlider(Math.min(100, Math.max(0, ((clientX - left) / width) * 100)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSlider(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateSlider(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
    setActive(false);
  };

  return (
    <div
      className="group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        border: "2px solid rgba(168,85,247,0.6)",
        boxShadow:
          "0 0 15px rgba(168,85,247,0.3), 0 0 45px rgba(109,40,217,0.2), 0 4px 24px rgba(0,0,0,0.5)",
        background: "linear-gradient(160deg, rgba(109,40,217,0.15), rgba(0,0,0,0.8))",
      }}
    >
      <div
        ref={containerRef}
        className="relative select-none cursor-ew-resize touch-none overflow-hidden"
        style={{ aspectRatio: "3/2" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* After image */}
        <Image
          src={after}
          alt={jobLabel ? `After: ${jobLabel}` : `After — transformation ${pairNumber}`}
          fill
          className="object-cover pointer-events-none"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          placeholder={blurAfter ? "blur" : "empty"}
          blurDataURL={blurAfter}
        />

        {/* Before image — clipped */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <Image
            src={before}
            alt={jobLabel ? `Before: ${jobLabel}` : `Before — transformation ${pairNumber}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            placeholder={blurBefore ? "blur" : "empty"}
            blurDataURL={blurBefore}
          />
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 pointer-events-none transition-all duration-75"
          style={{
            left: `${slider}%`,
            transform: "translateX(-50%)",
            width: active ? "3px" : "2px",
            background: "rgba(168,85,247,0.9)",
            boxShadow: active
              ? "0 0 20px rgba(168,85,247,1), 0 0 40px rgba(147,51,234,0.6)"
              : "0 0 12px rgba(168,85,247,0.8), 0 0 24px rgba(147,51,234,0.3)",
          }}
        >
          {/* Handle */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full flex items-center justify-center transition-transform duration-200"
            style={{
              width: active ? "44px" : "38px",
              height: active ? "44px" : "38px",
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              border: "2px solid rgba(255,255,255,0.9)",
              boxShadow: "0 0 20px rgba(168,85,247,1), 0 0 40px rgba(147,51,234,0.5), 0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="w-5 h-5 text-white"
              aria-hidden="true"
            >
              <path d="M8 4l-6 8 6 8M16 4l6 8-6 8" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <span
          className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full pointer-events-none backdrop-blur-sm"
          style={{
            fontFamily: "var(--font-oswald)",
            background: "rgba(0,0,0,0.6)",
            color: "rgba(255,255,255,0.8)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Before
        </span>
        <span
          className="absolute top-3 right-3 text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full pointer-events-none backdrop-blur-sm"
          style={{
            fontFamily: "var(--font-oswald)",
            background: "rgba(109,40,217,0.5)",
            color: "rgba(216,180,254,1)",
            border: "1px solid rgba(168,85,247,0.4)",
            boxShadow: "0 0 10px rgba(168,85,247,0.3)",
          }}
        >
          After
        </span>

        {/* Bottom gradient overlay for depth */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)" }}
        />
      </div>

      {/* Description bar */}
      {(description || tagline) && (
        <div
          className="px-5 py-3.5 text-sm text-white/60 tracking-wide"
          style={{
            borderTop: "1px solid rgba(168,85,247,0.2)",
            fontFamily: "var(--font-oswald)",
            background: "linear-gradient(to right, rgba(109,40,217,0.08), transparent)",
          }}
        >
          {tagline && (
            <span className="block text-purple-300/80 text-[11px] tracking-[0.2em] uppercase">
              {tagline}
            </span>
          )}
          {description}
        </div>
      )}
    </div>
  );
}
