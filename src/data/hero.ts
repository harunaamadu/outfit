// ─── Slide Data ────────────────────────────────────────────────────────────────
interface Slide {
  id: string;
  category: string;
  label: string;
  headline: [string, string];
  sub: string;
  cta: string;
  accent: string;
  bg: string;
  tag: string;
  stat: { value: number | string; label: string };
  imageUrl: {
    default: string;
    mobile?: string;
  };
  imagePos?: string;
}

export const SLIDES: Slide[] = [
  {
    id: "women",
    category: "Collection",
    label: "Women",
    headline: ["Effortless", "Elegance"],
    sub: "Spring / Summer 2025",
    cta: "Explore Women",
    accent: "#C9A87C", // warm gold
    bg: "from-[#1C1512] via-[#2A1F18] to-[#0E0C0A]",
    tag: "New Arrivals",
    stat: { value: 340, label: "New Pieces" },
    imageUrl: {
      default:
        "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=900&q=80&auto=format&fit=crop",
      mobile: "/images/dresses.jpg",
    },
    imagePos: "object-[50%_20%]",
  },
  {
    id: "men",
    category: "Collection",
    label: "Men",
    headline: ["Sharp &", "Refined"],
    sub: "Resort Season 2025",
    cta: "Explore Men",
    accent: "#7EB8C9",
    bg: "from-[#0D1618] via-[#111F24] to-[#080E10]",
    tag: "Best Sellers",
    stat: { value: 180, label: "Curated Styles" },
    imageUrl: {
      default:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&q=80&auto=format&fit=crop",
      mobile: "/images/outerwear.jpg",
    },
    imagePos: "object-[60%_10%]",
  },
  {
    id: "kids",
    category: "Collection",
    label: "Kids",
    headline: ["Play Bold,", "Live Bright"],
    sub: "Fun Essentials 2025",
    cta: "Explore Kids",
    accent: "#E8A87C",
    bg: "from-[#1A1108] via-[#221809] to-[#0F0A04]",
    tag: "Top Picks",
    stat: { value: 220, label: "Colorful Finds" },
    imageUrl: {
      default:
        "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&q=80&auto=format&fit=crop",
      mobile: "/images/trousers.jpg",
    },
    imagePos: "object-[50%_15%]",
  },
  {
    id: "accessories",
    category: "Collection",
    label: "Accessories",
    headline: ["The Final", "Statement"],
    sub: "Luxury Accents 2025",
    cta: "Explore Accessories",
    accent: "#B8A9C9",
    bg: "from-[#130D1A] via-[#1B1224] to-[#08060D]",
    tag: "Limited Edition",
    stat: { value: 95, label: "Signature Pieces" },
    imageUrl: {
      default:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=80&auto=format&fit=crop",
      mobile: "/images/accessories.jpg",
    },
    imagePos: "object-[50%_30%]",
  },
];

// ─── Easing ────────────────────────────────────────────────────────────────────

export const EASE = [0.76, 0, 0.24, 1] as const;
export const EASE_OUT = [0.0, 0.0, 0.2, 1] as const;
