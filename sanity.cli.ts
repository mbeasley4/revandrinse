import { defineCliConfig } from "sanity/cli";

// Config for the Sanity command line (`npx sanity ...`). The Studio itself is
// served by Next.js at /studio; this file only lets the CLI find the project
// and re-register the Studio's schema with Sanity after schema changes:
//
//   npx sanity deploy --external --schema-required
//
// Run that whenever fields are added or changed in sanity/schemaTypes.
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "kkqsrykv",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  },
  // Full URL because the Studio is hosted externally (inside the Next.js site).
  studioHost: "https://www.revandrinseauto.com/studio",
  deployment: {
    // The existing Studio registration, so deploys update it instead of
    // creating a second one.
    appId: "gy6ilh8vjck7pzfw3f5mqmpa",
  },
});
