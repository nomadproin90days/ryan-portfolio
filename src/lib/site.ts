export const SITE_URL = "https://luxetidestudio.com";
export const EMAIL = "ryan@luxetidestudio.com";
export const BOOKING_URL =
  "https://link.msgsndr.com/widget/booking/Ti4Dt85I47B5xG3rPUDJ";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/ryan-christmas-874845363";
export const GITHUB_URL = "https://github.com/nomadproin90days";
export const INSTAGRAM_URL = "https://www.instagram.com/nomadproin90days/";
export const INSTAGRAM_HANDLE = "@nomadproin90days";

/**
 * Hosted free-PDF link. Leave empty until the file has a public URL.
 * When this is a non-empty URL, the free-PDF form shows a download button after submit.
 */
export const FREEBIE_PDF_URL = "";

export const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${EMAIL}`;

export interface RouteMeta {
  title: string;
  description: string;
}

/** Per-route title (<=60 chars) and description (<=160 chars). */
export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "Luxetide Studio | Leads, CRM and Follow-up",
    description:
      "Ryan Christmas helps home service businesses and the agencies that serve them stop losing leads to slow follow-up. Remote since 2019, Puerto Escondido.",
  },
  "/about": {
    title: "About Ryan Christmas | Luxetide Studio",
    description:
      "Ryan Christmas helps service businesses generate leads, engage customers, manage their CRM and keep clients. Remote since 2019, Puerto Escondido, Mexico.",
  },
  "/content": {
    title: "Short-Form Video Editing and Clipping | Luxetide Studio",
    description:
      "Talking-head reels with karaoke captions, clip editing for creator campaigns, and LuxeTide Clipper, a free on-device clipping app for Mac.",
  },
  "/digital-nomads": {
    title: "Get Paid After Landing Abroad | Luxetide Studio",
    description:
      "Free PDF: the 7 remote gigs Ryan Christmas used after landing abroad with $0. For people planning a move who want income before the money runs out.",
  },
  "/contact": {
    title: "Contact | Luxetide Studio",
    description:
      "Get in touch with Ryan Christmas at Luxetide Studio about lead generation, CRM and GoHighLevel automation, client retention, AI agents, or short-form video.",
  },
  "/case-studies/contractors": {
    title: "Contractors CRM Network Case Study | Luxetide Studio",
    description:
      "How 184 GoHighLevel sub-accounts became one contractor CRM network with shared snapshots, pipelines, and consistent reporting.",
  },
  "/case-studies/healthcare": {
    title: "Healthcare A2P 10DLC Case Study | Luxetide Studio",
    description:
      "A2P 10DLC registration and HIPAA-aware SMS infrastructure for a medical communications company, built for patient messaging at scale.",
  },
  "/case-studies/csm-operations": {
    title: "CSM Operations Case Study | Luxetide Studio",
    description:
      "One customer success manager, six command-line tools: running a client portfolio on automation instead of headcount.",
  },
  "/case-studies/clarity": {
    title: "AI Sales Co-pilot Case Study | Luxetide Studio",
    description:
      "A recorded sales call becomes a scope of work, estimate and rep score. Plus a live client portal and an event-driven operations monitor.",
  },
  "/hire": {
    title: "Hiring Information | Luxetide Studio",
    description:
      "Availability, work authorisation, and the questions hiring teams ask, answered. AI implementation, solutions architecture, revenue systems.",
  },
  "/journey": {
    title: "Build Journey | Luxetide Studio",
    description:
      "Twelve months at a digital marketing agency, from day-one mock calls in June 2025 through June 2026. A log of what Ryan Christmas built.",
  },
  "/blog/april-2026-performance": {
    title: "April 2026 Performance Report | Luxetide Studio",
    description:
      "How I finished #1 on a 138-client CSM book in April 2026: 3.4% churn, $44.7K MRR, and the systems behind it.",
  },
  "/transcriber": {
    title: "Free Video Transcriber | Luxetide Studio",
    description:
      "Free browser-based video transcriber. Paste a link and get a clean text transcript you can search, copy, and export. No account required.",
  },
  "/instagram-transcript": {
    title: "Instagram Transcript Generator | Luxetide Studio",
    description:
      "Turn any Instagram Reel or video into a clean, searchable text transcript. Free, browser-based, no account required.",
  },
  "/tiktok-transcript": {
    title: "TikTok Transcript Generator | Luxetide Studio",
    description:
      "Turn any TikTok video into a clean, searchable text transcript. Free, browser-based, no account required.",
  },
  "/youtube-transcript": {
    title: "YouTube Transcript Generator | Luxetide Studio",
    description:
      "Turn any YouTube video into a clean, searchable text transcript. Free, browser-based, no account required.",
  },
};

export const OG_IMAGE = `${SITE_URL}/images/ryan-coast.jpg`;
