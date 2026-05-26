/**
 * lib/routes.ts
 *
 * Single source of truth for every dynamic route in the app.
 * Each entry maps a URL pattern to:
 *   - a human-readable title and description
 *   - breadcrumb ancestors
 *   - product filter params (passed straight to getProducts)
 *   - optional static-params hint for generateStaticParams
 *
 * Import `resolveRoute` in any page to avoid duplicating this logic.
 */

import type { ActiveFilters } from "@/types/filters";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ResolvedRoute {
  title:       string;
  description: string;
  breadcrumbs: { label: string; href: string }[];
  filters:     Partial<ActiveFilters>;
  /** If true, show the "Sale" badge styling on the page header */
  isSale?:     boolean;
}

// ─── Valid gender segments ────────────────────────────────────────────────────

export const VALID_GENDERS = ["women", "men", "kids"] as const;
export type  Gender        = typeof VALID_GENDERS[number];

export function isValidGender(s: string): s is Gender {
  return (VALID_GENDERS as readonly string[]).includes(s);
}

// ─── Gender display labels ────────────────────────────────────────────────────

const GENDER_LABELS: Record<Gender, string> = {
  women: "Women",
  men:   "Men",
  kids:  "Kids",
};

// ─── Category → label map (covers all nav headings) ──────────────────────────

const CATEGORY_LABELS: Record<string, string> = {
  // Women / Men shared
  "new-in":       "New In",
  clothing:       "Clothing",
  shoes:          "Shoes",
  bags:           "Bags",
  accessories:    "Accessories",
  jewellery:      "Jewellery",
  designers:      "Designers",
  sale:           "Sale",
  // Clothing subcategories
  tops:           "Tops",
  blouses:        "Blouses",
  "t-shirts":     "T-Shirts",
  knitwear:       "Knitwear",
  bodysuits:      "Bodysuits",
  trousers:       "Trousers",
  skirts:         "Skirts",
  jeans:          "Jeans",
  shorts:         "Shorts",
  dresses:        "Dresses",
  jumpsuits:      "Jumpsuits",
  suits:          "Suits",
  "co-ords":      "Co-ords",
  coats:          "Coats",
  jackets:        "Jackets",
  blazers:        "Blazers",
  "leather-jackets": "Leather Jackets",
  shirts:         "Shirts",
  hoodies:        "Hoodies",
  // Shoes subcategories
  heels:          "Heels",
  flats:          "Flats",
  boots:          "Boots",
  sneakers:       "Sneakers",
  sandals:        "Sandals",
  mules:          "Mules",
  loafers:        "Loafers",
  // Bags subcategories
  shoulder:       "Shoulder Bags",
  totes:          "Tote Bags",
  mini:           "Mini Bags",
  clutches:       "Clutches",
  "belt-bags":    "Belt Bags",
  backpacks:      "Backpacks",
  messenger:      "Messenger Bags",
  // Kids
  girls:          "Girls",
  boys:           "Boys",
  "0-6":          "Ages 0–6",
  "6-14":         "Ages 6–14",
  outerwear:      "Outerwear",
  // Gift
  "for-her":      "For Her",
  "for-him":      "For Him",
  // Sale
  women:          "Women",
  men:            "Men",
  kids:           "Kids",
};

function labelFor(segment: string): string {
  return CATEGORY_LABELS[segment] ?? segment
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

// ─── /products/[gender] ───────────────────────────────────────────────────────

export function resolveGenderRoute(gender: string): ResolvedRoute | null {
  if (!isValidGender(gender)) return null;

  const label = GENDER_LABELS[gender];

  return {
    title:       label,
    description: `Shop the finest edit of ${label.toLowerCase()}'s luxury fashion — clothing, shoes, bags and accessories from over 200 international designers.`,
    breadcrumbs: [{ label: "Home", href: "/" }],
    filters:     { gender },
  };
}

// ─── /products/[gender]/[...segments] ────────────────────────────────────────

export function resolveProductSegmentsRoute(
  gender:   string,
  segments: string[],
): ResolvedRoute | null {
  if (!isValidGender(gender)) return null;

  const genderLabel   = GENDER_LABELS[gender];
  const genderHref    = `/products/${gender}`;
  const [cat, ...sub] = segments;

  const isSaleCat = cat === "sale";

  // Build breadcrumbs: Home → Women → Clothing → Tops
  const breadcrumbs: { label: string; href: string }[] = [
    { label: "Home",       href: "/"           },
    { label: genderLabel,  href: genderHref    },
  ];

  let href = `${genderHref}/${cat}`;
  breadcrumbs.push({ label: labelFor(cat), href });

  for (const s of sub) {
    href += `/${s}`;
    breadcrumbs.push({ label: labelFor(s), href });
  }

  // The last segment is the current page — pop it off to avoid duplication
  // (ProductsPageClient appends title as the final crumb)
  breadcrumbs.pop();

  const leafLabel = labelFor(segments.at(-1)!);
  const title     = `${genderLabel}'s ${leafLabel}`;

  // Map URL segments → filter values
  const filters: Partial<ActiveFilters> = { gender };
  if (!isSaleCat) {
    filters.category = labelFor(cat);
    if (sub.length) filters.subcategory = labelFor(sub.at(-1)!);
  } else {
    filters.isSale = true;
  }

  return {
    title,
    description: `Shop ${title.toLowerCase()} at Outfit — curated luxury from the world's finest designers.`,
    breadcrumbs,
    filters,
    isSale: isSaleCat,
  };
}

// ─── /gift/[...segments] ─────────────────────────────────────────────────────

export function resolveGiftRoute(segments: string[]): ResolvedRoute {
  if (!segments.length) {
    return {
      title:       "Gift",
      description: "Discover the perfect luxury gift — curated by occasion, recipient and price.",
      breadcrumbs: [{ label: "Home", href: "/" }],
      filters:     {},
    };
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Gift", href: "/gift" },
  ];

  let href = "/helen";
  for (const s of segments.slice(0, -1)) {
    href += `/${s}`;
    breadcrumbs.push({ label: labelFor(s), href });
  }

  const leaf = segments.at(-1)!;

  return {
    title:       `Gift — ${labelFor(leaf)}`,
    description: `Shop luxury gifts ${labelFor(leaf).toLowerCase()} at Outfit.`,
    breadcrumbs,
    filters:     {},
  };
}

// ─── /sale/[...segments] ─────────────────────────────────────────────────────

export function resolveSaleRoute(segments: string[]): ResolvedRoute {
  const breadcrumbs: { label: string; href: string }[] = [
    { label: "Home", href: "/" },
    { label: "Sale", href: "/sale" },
  ];

  const filters: Partial<ActiveFilters> = { isSale: true };

  if (!segments.length) {
    return {
      title:       "Sale",
      description: "Shop luxury fashion on sale — up to 70% off clothing, shoes, bags and accessories.",
      breadcrumbs: [{ label: "Home", href: "/" }],
      filters,
      isSale: true,
    };
  }

  const [first, ...rest] = segments;

  // /sale/women | /sale/men | /sale/kids
  if (isValidGender(first)) {
    filters.gender = first;
    breadcrumbs.push({ label: GENDER_LABELS[first], href: `/sale/${first}` });

    if (rest.length) {
      filters.category = labelFor(rest[0]);
      breadcrumbs.push({ label: labelFor(rest[0]), href: `/sale/${first}/${rest[0]}` });
    }
  } else {
    // /sale/clothing | /sale/bags etc.
    filters.category = labelFor(first);
    breadcrumbs.push({ label: labelFor(first), href: `/sale/${first}` });
  }

  // Pop last crumb (client appends title)
  breadcrumbs.pop();

  const leafLabel = labelFor(segments.at(-1)!);

  return {
    title:       `${leafLabel} Sale`,
    description: `Shop ${leafLabel.toLowerCase()} on sale at Outfit — up to 70% off selected styles.`,
    breadcrumbs,
    filters,
    isSale: true,
  };
}

// ─── /special/[...segments] ──────────────────────────────────────────────────

export function resolveSpecialRoute(segments: string[]): ResolvedRoute {
  if (!segments.length) {
    return {
      title:       "Special",
      description: "Explore capsule collections, collaborations and sustainability at Outfit.",
      breadcrumbs: [{ label: "Home", href: "/" }],
      filters:     {},
    };
  }

  const breadcrumbs = [
    { label: "Home",    href: "/"        },
    { label: "Special", href: "/special" },
  ];

  const leaf = segments.at(-1)!;

  return {
    title:       labelFor(leaf),
    description: `${labelFor(leaf)} — exclusively at Outfit.`,
    breadcrumbs,
    filters:     {},
  };
}