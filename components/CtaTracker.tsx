"use client";
import { useEffect } from "react";
import { sendGTMEvent } from "@next/third-parties/google";

/**
 * Sends a `cta_click` event to Google Tag Manager's dataLayer whenever a
 * visitor clicks a booking link (sms: / tel: / mailto:) or any element marked
 * with data-cta. GTM forwards it to GA4, where it is counted as a key event.
 */
export default function CtaTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[data-cta], a[href^="sms:"], a[href^="tel:"], a[href^="mailto:"]'
      );
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      const method = href.split(":")[0];
      sendGTMEvent({
        event: "cta_click",
        cta_location: el.dataset.cta ?? "unlabeled",
        cta_text: (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100),
        cta_method: ["sms", "tel", "mailto"].includes(method) ? method : "link",
        link_url: href,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
