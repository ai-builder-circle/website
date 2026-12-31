import type { ContentImage } from "./types";

export type ForgeProject = {
  slug: string;
  name: string;
  problem: string;
  /** The project's own one-line pitch. */
  line?: string;
  credits: { role: string; names: string[] }[];
  status: string;
  /** Gets the big card. One project at a time. */
  flagship?: boolean;
  image?: ContentImage;
};

// To add a project: add one entry here. They show in this order.
export const projects: ForgeProject[] = [
  {
    slug: "rebook",
    name: "Rebook",
    problem:
      "Local businesses need creative work and local creatives need paying clients, but they struggle to find each other.",
    line: "Hire local creators, get hired.",
    credits: [
      {
        role: "Founders",
        names: ["Kananelo", "Symphorose", "Rotshidzwa", "Banele"],
      },
      { role: "Project manager", names: ["Oratile"] },
      { role: "System design", names: ["Tlhompho"] },
    ],
    status:
      "In development. Next step is a pilot in one Johannesburg township.",
    flagship: true,
    image: {
      src: "/photos/rebook-poster.webp",
      alt: "Rebook poster: Same street. Finally met.",
      width: 1280,
      height: 1600,
    },
  },
  {
    slug: "fraudfence",
    name: "FraudFence SA",
    problem:
      "One fake invoice or payment screenshot can wipe out a small trader.",
    credits: [
      { role: "Built by", names: ["Hope", "Rotshidzwa", "Mosima", "Kananelo"] },
    ],
    status: "Prototype, built at HackSecure 2026",
  },
  {
    slug: "study-sessions",
    name: "Study Sessions platform",
    problem: "A place for FORGE’s study sessions.",
    credits: [{ role: "Built by", names: ["Hope"] }],
    status: "Shipped, August 2026",
  },
  {
    slug: "tracker",
    name: "FORGE tracker",
    problem:
      "Keeps weekly commitments visible, so people finish what they said they would.",
    credits: [{ role: "Built by", names: ["Hope"] }],
    status: "Live",
  },
  {
    slug: "dsa-practice",
    name: "DSA practice repo",
    problem:
      "Practice questions asked the way companies ask them, checked by an automated judge.",
    credits: [
      { role: "Built by", names: ["FORGE"] },
      { role: "Roadmap", names: ["Tshireletso"] },
    ],
    status: "For members",
  },
];
