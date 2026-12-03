export type KitVersion = {
  version: string;
  date: string;
  changes: string[];
};

// Add new releases to this array; the page renders newest first.
export const kitVersions: KitVersion[] = [
  {
    version: "v1",
    date: "2026-12-03",
    changes: [
      "Six work folders (projects, outputs, data, workflows, assets, archive), each with a README and a sample file.",
      "Reframed as a productivity system: a hard cap of three priorities a day, a daily loop, and a weekly review.",
      "Skills for the whole loop: /setup-my-os, /start, /wrap, /learn and /review.",
      "Free release, delivered by email.",
    ],
  },
];
