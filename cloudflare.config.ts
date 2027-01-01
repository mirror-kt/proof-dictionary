import { defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "proofdict",
    compatibilityDate: "2025-08-06",
    previewUrls: true,
    triggers: [
      triggers.fetch({
        pattern: "proofdict.mirror-kt.dev/*",
        zone: "mirror-kt.dev",
      }),
    ],
  },
});
