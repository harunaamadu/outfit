import type { Metadata } from "next";

const siteName = process.env.NEXT_PUBLIC_WEBSITE_NAME ?? "Outfit";
const siteUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

// ─── Base metadata (used in layout.tsx) ───────────────────────────────────────

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s — ${siteName}`,
  },
  description: `${siteName} — Discover curated fashion for women, men, kids, and accessories.`,
  applicationName: siteName,
  keywords: ["fashion", "clothing", "women", "men", "kids", "accessories", "style"],
  authors: [{ name: siteName }],
  creator: siteName,
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description: `${siteName} — Discover curated fashion for everyone.`,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: `${siteName} — Discover curated fashion for everyone.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ─── Page-level metadata helper ───────────────────────────────────────────────

export function createMetadata(overrides: Partial<Metadata>): Metadata {
  return {
    ...baseMetadata,
    ...overrides,
  };
}