import type { ContentImage } from "./types";

export type ForgeEvent = {
  slug: string;
  title: string;
  /** ISO start date. Use YYYY-MM when the day isn't known. */
  date: string;
  dateLabel: string;
  /** What FORGE called its own session, if it had a name. */
  session?: string;
  summary: string;
  /** The first image is the main one. */
  images: ContentImage[];
  featured?: boolean;
  quote?: { text: string; name: string; role: string };
};

// To add an event: put its photo in assets/photos and add one entry here.
// The page sorts by date, newest first.
const entries: ForgeEvent[] = [
  {
    slug: "devfest-soweto",
    title: "DevFest Soweto",
    date: "2026-12-12",
    dateLabel: "12 December 2026",
    summary:
      "Kananelo spoke at DevFest Soweto with “The Case of the Missing Stokvel Money”, a detective story told through data, made for people who don’t work in data.",
    images: [
      {
        src: "/photos/devfest-soweto.webp",
        alt: "Kananelo in a FORGE T-shirt setting up a laptop before a talk.",
        width: 900,
        height: 1600,
        position: "50% 45%",
      },
    ],
  },
  {
    slug: "nemisa-hackathon-final",
    title: "Nemisa Hackathon final, Midrand",
    date: "2026-11-27",
    dateLabel: "27 November 2026",
    summary:
      "Rebook was selected from 130 teams and finished in the top 12. Built by Symphorose, Rotshidzwa, Banele and Kananelo.",
    images: [
      {
        src: "/photos/nemisa-final-team.webp",
        alt: "The Rebook team talking through their idea around a desk of laptops.",
        width: 1600,
        height: 1066,
      },
      {
        src: "/photos/nemisa-final-mentor.webp",
        alt: "A mentor speaking to the Rebook team at the Nemisa Hackathon final.",
        width: 1600,
        height: 1198,
      },
    ],
    featured: true,
  },
  {
    slug: "breaking-into-cloud",
    title: "Breaking into Cloud",
    date: "2026-11-25",
    dateLabel: "25 November 2026",
    summary:
      "Andiswa hosted Breaking into Cloud with the Ekurhuleni Tech Community. Guest speaker Sibusiso Dale Skhosana spoke about going from student to full-time work in the cloud.",
    images: [
      {
        src: "/photos/breaking-into-cloud-group.webp",
        alt: "Everyone who came to Breaking into Cloud, standing together in the lab.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/breaking-into-cloud-table.webp",
        alt: "Builders working on laptops around one table.",
        width: 1600,
        height: 1200,
      },
    ],
  },
  {
    slug: "aws-community-day",
    title: "AWS Community Day Johannesburg",
    date: "2026-10-30",
    dateLabel: "30 October 2026",
    summary:
      "Symphorose took the stage with her own talk on testing and software quality, told from a beginner’s point of view.",
    images: [
      {
        src: "/photos/aws-community-day-symphorose.webp",
        alt: "Symphorose speaking into a microphone on stage.",
        width: 1560,
        height: 1040,
      },
      {
        src: "/photos/aws-community-day-room.webp",
        alt: "Symphorose at the podium, seen from the audience.",
        width: 1560,
        height: 1040,
      },
    ],
    featured: true,
  },
  {
    slug: "hacksecure",
    title: "HackSecure 2026",
    date: "2026-10-27",
    dateLabel: "27–28 October 2026",
    summary:
      "Hope, Rotshidzwa, Mosima and Kananelo built FraudFence SA in two days to protect small traders from payment fraud. We didn’t win. A judge told us to build products, not hackathon projects, so that’s what we did next.",
    images: [
      {
        src: "/photos/hacksecure-team.webp",
        alt: "Team FORGE on stage at HackSecure 2026.",
        width: 900,
        height: 1600,
        position: "50% 45%",
      },
    ],
  },
  {
    slug: "devfest-pretoria",
    title: "GDG Pretoria DevFest",
    date: "2026-10",
    dateLabel: "October 2026",
    session: "Build Your Way In",
    summary:
      "We ran the FORGE Build session at Tshwane North TVET College: a full hall, a 25-minute timer, and one brief, to build something real. Lesego was MC, supported by Banele and Wandile.",
    images: [
      {
        src: "/photos/devfest-pretoria-hall.webp",
        alt: "A full hall of builders on laptops at DevFest Pretoria.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/photos/devfest-pretoria-timer.webp",
        alt: "A 25-minute countdown on the big screen while the room builds.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/photos/devfest-pretoria-stage.webp",
        alt: "FORGE members presenting on stage at DevFest Pretoria.",
        width: 1200,
        height: 1600,
      },
    ],
    featured: true,
    quote: {
      text: "Feedback received from the community is that they enjoyed the FORGE Build session.",
      name: "Tash",
      role: "Community Manager, GDG Pretoria",
    },
  },
];

export const events = entries.toSorted((a, b) => b.date.localeCompare(a.date));
