import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { describeJob } from "./business";
import { SERVICE_PAGES } from "./services";

// Hero photos for the /services pages come from real jobs: the "after" photo of
// a before/after entry in the Studio. Nothing here is stock imagery.

export interface ServicePhoto {
  /** Sharp, portrait-cropped version for the framed photo. */
  src: string;
  /** Small version used blurred as the section backdrop. */
  backdrop: string;
  lqip?: string;
  alt: string;
}

interface JobPhoto {
  description?: string;
  vehicleType?: string;
  town?: string;
  service?: string;
  url: string;
  lqip?: string;
}

type Kind = "interior" | "exterior";

// Which kind of job photo each page shows, and which one of that kind, so the
// five pages don't all share a picture.
const PICKS: Record<string, { kind: Kind; index: number }> = {
  "interior-detailing": { kind: "interior", index: 0 },
  "exterior-detailing": { kind: "exterior", index: 0 },
  "full-detail": { kind: "exterior", index: 3 },
  // Clay bar is a paint treatment, so it gets a paintwork shot, not the wheel.
  "clay-bar-treatment": { kind: "exterior", index: 1 },
  // Stain extraction is fabric work, so it gets the carpet and floor mat shot.
  "stain-extraction": { kind: "interior", index: 3 },
};

// Prefer the Service tag; fall back to the free-text description for jobs
// that haven't been tagged yet.
function kindOf(job: JobPhoto): Kind | undefined {
  if (job.service === "interior" || job.service === "exterior") return job.service;
  if (/interior/i.test(job.description ?? "")) return "interior";
  if (/exterior/i.test(job.description ?? "")) return "exterior";
  return undefined;
}

export async function getServicePhotos(): Promise<Record<string, ServicePhoto | undefined>> {
  const jobs: JobPhoto[] = await client.fetch(
    `*[_type == "beforeAfterPair" && defined(after)]
      | order(vehicleType asc, order asc) {
        description,
        vehicleType,
        town,
        service,
        "url": after.asset->url,
        "lqip": after.asset->metadata.lqip
      }`
  );

  const byKind: Record<Kind, JobPhoto[]> = {
    interior: jobs.filter((j) => kindOf(j) === "interior"),
    exterior: jobs.filter((j) => kindOf(j) === "exterior"),
  };

  return Object.fromEntries(
    SERVICE_PAGES.map((service) => {
      const pick = PICKS[service.slug];
      const pool = pick ? byKind[pick.kind] : [];
      const job = pool.length > 0 ? pool[pick.index % pool.length] : undefined;
      if (!job) return [service.slug, undefined];
      return [
        service.slug,
        {
          src: urlFor(job.url).width(900).height(1200).fit("crop").quality(80).auto("format").url(),
          backdrop: urlFor(job.url).width(400).quality(40).auto("format").url(),
          lqip: job.lqip,
          alt: `${describeJob(job) ?? "Vehicle after detailing"} by Rev & Rinse Auto Detailing`,
        },
      ];
    })
  );
}
