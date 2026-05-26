// data/navigation.ts
import type { GenderTab, MegaMenuCategory } from "@/types";

export const WEBSITE_NAME = process.env.NEXT_PUBLIC_WEBSITE_NAME || "Website Name";

// ─── Shared banner used on "New In" across genders ───────────────────────────
const FREE_DELIVERY_BANNER = {
  bannerLabel: "Free delivery on orders over $500 →",
  bannerHref: "/shipping",
};

// ─── WOMEN categories (sidebar + right-panel content) ────────────────────────
const WOMEN_CATEGORIES: MegaMenuCategory[] = [
  {
    id: "new-in",
    label: "New In",
    href: "/products/women/new-in",
    columns: [
      {
        heading: "Category",
        links: [
          { label: "View All New Arrivals", href: "/products/women/new-in" },
          { label: "Clothing", href: "/products/women/new-in/clothing" },
          { label: "Bags", href: "/products/women/new-in/bags" },
          { label: "Shoes", href: "/products/women/new-in/shoes" },
          { label: "Accessories", href: "/products/women/new-in/accessories" },
          { label: "Jewellery", href: "/products/women/new-in/jewellery" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "The Row", href: "/designers/the-row" },
          { label: "Loewe", href: "/designers/loewe" },
          { label: "Totême", href: "/designers/toteme" },
          { label: "Jil Sander", href: "/designers/jil-sander" },
          { label: "Lemaire", href: "/designers/lemaire" },
        ],
      },
      {
        heading: "Editorial",
        links: [
          { label: "Summer '25 Edit", href: "/editorial/summer-25" },
          { label: "Resort Collection", href: "/editorial/resort" },
          { label: "Wardrobe Essentials", href: "/editorial/essentials" },
        ],
      },
    ],
    featured: [
      {
        label: "Summer Edit",
        href: "/editorial/summer-25",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "Summer 2025 editorial",
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "clothing",
    label: "Clothing",
    href: "/products/women/clothing",
    columns: [
      {
        heading: "Tops",
        links: [
          { label: "All Tops", href: "/products/women/clothing/tops" },
          { label: "Blouses", href: "/products/women/clothing/blouses" },
          { label: "T-Shirts", href: "/products/women/clothing/t-shirts" },
          { label: "Knitwear", href: "/products/women/clothing/knitwear" },
          { label: "Bodysuits", href: "/products/women/clothing/bodysuits" },
        ],
      },
      {
        heading: "Bottoms",
        links: [
          { label: "Trousers", href: "/products/women/clothing/trousers" },
          { label: "Skirts", href: "/products/women/clothing/skirts" },
          { label: "Jeans", href: "/products/women/clothing/jeans" },
          { label: "Shorts", href: "/products/women/clothing/shorts" },
        ],
      },
      {
        heading: "Dresses & Suits",
        links: [
          { label: "Dresses", href: "/products/women/clothing/dresses" },
          { label: "Jumpsuits", href: "/products/women/clothing/jumpsuits" },
          { label: "Suits", href: "/products/women/clothing/suits" },
          { label: "Co-ords", href: "/products/women/clothing/co-ords" },
        ],
      },
      {
        heading: "Outerwear",
        links: [
          { label: "Coats", href: "/products/women/clothing/coats" },
          { label: "Jackets", href: "/products/women/clothing/jackets" },
          { label: "Blazers", href: "/products/women/clothing/blazers" },
          { label: "Leather Jackets", href: "/products/women/clothing/leather-jackets" },
        ],
      },
    ],
    featured: [
      {
        label: "The Row Essentials",
        href: "/editorial/the-row",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "The Row clothing edit",
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "shoes",
    label: "Shoes",
    href: "/products/women/shoes",
    columns: [
      {
        heading: "Category",
        links: [
          { label: "All Shoes", href: "/products/women/shoes" },
          { label: "Heels", href: "/products/women/shoes/heels" },
          { label: "Flats", href: "/products/women/shoes/flats" },
          { label: "Boots", href: "/products/women/shoes/boots" },
          { label: "Sneakers", href: "/products/women/shoes/sneakers" },
          { label: "Sandals", href: "/products/women/shoes/sandals" },
          { label: "Mules", href: "/products/women/shoes/mules" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Manolo Blahnik", href: "/designers/manolo-blahnik" },
          { label: "Aquazzura", href: "/designers/aquazzura" },
          { label: "Gianvito Rossi", href: "/designers/gianvito-rossi" },
          { label: "Roger Vivier", href: "/designers/roger-vivier" },
          { label: "Valentino", href: "/designers/valentino" },
          { label: "Jimmy Choo", href: "/designers/jimmy-choo" },
        ],
      },
      {
        heading: "Editorial",
        links: [
          { label: "Shoe of the Season", href: "/editorial/shoe-season" },
          { label: "Party Shoes", href: "/editorial/party-shoes" },
          { label: "Everyday Flats", href: "/editorial/everyday-flats" },
        ],
      },
    ],
    featured: [
      {
        label: "Aquazzura Edit",
        href: "/designers/aquazzura",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "Aquazzura shoes collection",
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "bags",
    label: "Bags",
    href: "/products/women/bags",
    columns: [
      {
        heading: "Style",
        links: [
          { label: "All Bags", href: "/products/women/bags" },
          { label: "Shoulder Bags", href: "/products/women/bags/shoulder" },
          { label: "Tote Bags", href: "/products/women/bags/totes" },
          { label: "Mini Bags", href: "/products/women/bags/mini" },
          { label: "Clutches", href: "/products/women/bags/clutches" },
          { label: "Belt Bags", href: "/products/women/bags/belt-bags" },
          { label: "Backpacks", href: "/products/women/bags/backpacks" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "Loewe", href: "/designers/loewe" },
          { label: "Prada", href: "/designers/prada" },
          { label: "Celine", href: "/designers/celine" },
          { label: "Jacquemus", href: "/designers/jacquemus" },
          { label: "The Row", href: "/designers/the-row" },
        ],
      },
      {
        heading: "Editorial",
        links: [
          { label: "The Row Bag Edit", href: "/editorial/the-row-bags" },
          { label: "Summer Basket Bags", href: "/editorial/basket-bags" },
          { label: "Investment Pieces", href: "/editorial/investment-bags" },
        ],
      },
    ],
    featured: [
      {
        label: "The Row Bag Edit",
        href: "/editorial/the-row-bags",
        imageSrc: "/images/deals.jpg",
        imageAlt: "The Row bag collection",
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "designers",
    label: "Designers",
    href: "/designers",
    columns: [
      {
        heading: "A–F",
        links: [
          { label: "Acne Studios", href: "/designers/acne-studios" },
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "Celine", href: "/designers/celine" },
          { label: "Dries Van Noten", href: "/designers/dries-van-noten" },
          { label: "Etro", href: "/designers/etro" },
          { label: "Ferragamo", href: "/designers/ferragamo" },
        ],
      },
      {
        heading: "G–L",
        links: [
          { label: "Givenchy", href: "/designers/givenchy" },
          { label: "Jacquemus", href: "/designers/jacquemus" },
          { label: "Jil Sander", href: "/designers/jil-sander" },
          { label: "Lemaire", href: "/designers/lemaire" },
          { label: "Loewe", href: "/designers/loewe" },
        ],
      },
      {
        heading: "M–Z",
        links: [
          { label: "Marni", href: "/designers/marni" },
          { label: "Prada", href: "/designers/prada" },
          { label: "The Row", href: "/designers/the-row" },
          { label: "Totême", href: "/designers/toteme" },
          { label: "Valentino", href: "/designers/valentino" },
        ],
      },
    ],
    featured: [
      {
        label: "All Designers",
        href: "/designers",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "Designer index",
      },
    ],
  },
  {
    id: "sale",
    label: "Sale",
    href: "/sale",
    isSale: true,
    columns: [
      {
        heading: "products Sale",
        links: [
          { label: "All Sale", href: "/sale" },
          { label: "Clothing Sale", href: "/sale/clothing" },
          { label: "Shoes Sale", href: "/sale/shoes" },
          { label: "Bags Sale", href: "/sale/bags" },
          { label: "Accessories Sale", href: "/sale/accessories" },
        ],
      },
      {
        heading: "By Discount",
        links: [
          { label: "Up to 30% off", href: "/sale?discount=30" },
          { label: "Up to 50% off", href: "/sale?discount=50" },
          { label: "Up to 70% off", href: "/sale?discount=70" },
        ],
      },
      {
        heading: "Designer Sale",
        links: [
          { label: "Valentino Sale", href: "/sale/valentino" },
          { label: "Prada Sale", href: "/sale/prada" },
          { label: "Loewe Sale", href: "/sale/loewe" },
          { label: "Marni Sale", href: "/sale/marni" },
        ],
      },
    ],
    featured: [
      {
        label: "Final Reductions",
        href: "/sale",
        imageSrc: "/images/deals.jpg",
        imageAlt: "Sale items",
      },
    ],
    bannerLabel: "Up to 70% off selected styles →",
    bannerHref: "/sale",
  },
];

// ─── MEN categories ───────────────────────────────────────────────────────────
const MEN_CATEGORIES: MegaMenuCategory[] = [
  {
    id: "men-new-in",
    label: "New In",
    href: "/products/men/new-in",
    columns: [
      {
        heading: "Category",
        links: [
          { label: "View All New Arrivals", href: "/products/men/new-in" },
          { label: "Clothing", href: "/products/men/new-in/clothing" },
          { label: "Bags", href: "/products/men/new-in/bags" },
          { label: "Shoes", href: "/products/men/new-in/shoes" },
          { label: "Accessories", href: "/products/men/new-in/accessories" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "Loewe", href: "/designers/loewe" },
          { label: "Jil Sander", href: "/designers/jil-sander" },
          { label: "Lemaire", href: "/designers/lemaire" },
          { label: "Dries Van Noten", href: "/designers/dries-van-noten" },
        ],
      },
      {
        heading: "Editorial",
        links: [
          { label: "Summer '25 Edit", href: "/editorial/men-summer-25" },
          { label: "Tailoring Guide", href: "/editorial/tailoring" },
          { label: "Wardrobe Essentials", href: "/editorial/men-essentials" },
        ],
      },
    ],
    featured: [
      {
        label: "Men's Edit",
        href: "/products/men/new-in",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "Men's new arrivals",
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "men-clothing",
    label: "Clothing",
    href: "/products/men/clothing",
    columns: [
      {
        heading: "Tops",
        links: [
          { label: "T-Shirts", href: "/products/men/clothing/t-shirts" },
          { label: "Shirts", href: "/products/men/clothing/shirts" },
          { label: "Knitwear", href: "/products/men/clothing/knitwear" },
          { label: "Hoodies", href: "/products/men/clothing/hoodies" },
        ],
      },
      {
        heading: "Bottoms",
        links: [
          { label: "Trousers", href: "/products/men/clothing/trousers" },
          { label: "Jeans", href: "/products/men/clothing/jeans" },
          { label: "Shorts", href: "/products/men/clothing/shorts" },
        ],
      },
      {
        heading: "Outerwear",
        links: [
          { label: "Coats", href: "/products/men/clothing/coats" },
          { label: "Jackets", href: "/products/men/clothing/jackets" },
          { label: "Blazers", href: "/products/men/clothing/blazers" },
        ],
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "men-shoes",
    label: "Shoes",
    href: "/products/men/shoes",
    columns: [
      {
        heading: "Category",
        links: [
          { label: "All Shoes", href: "/products/men/shoes" },
          { label: "Sneakers", href: "/products/men/shoes/sneakers" },
          { label: "Boots", href: "/products/men/shoes/boots" },
          { label: "Loafers", href: "/products/men/shoes/loafers" },
          { label: "Sandals", href: "/products/men/shoes/sandals" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Common Projects", href: "/designers/common-projects" },
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "Berluti", href: "/designers/berluti" },
          { label: "Valentino", href: "/designers/valentino" },
        ],
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "men-bags",
    label: "Bags",
    href: "/products/men/bags",
    columns: [
      {
        heading: "Style",
        links: [
          { label: "All Bags", href: "/products/men/bags" },
          { label: "Backpacks", href: "/products/men/bags/backpacks" },
          { label: "Tote Bags", href: "/products/men/bags/totes" },
          { label: "Messenger Bags", href: "/products/men/bags/messenger" },
          { label: "Belt Bags", href: "/products/men/bags/belt-bags" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Loewe", href: "/designers/loewe" },
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "Prada", href: "/designers/prada" },
          { label: "Marni", href: "/designers/marni" },
        ],
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "men-designers",
    label: "Designers",
    href: "/designers",
    columns: [
      {
        heading: "A–F",
        links: [
          { label: "Acne Studios", href: "/designers/acne-studios" },
          { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
          { label: "Dries Van Noten", href: "/designers/dries-van-noten" },
          { label: "Etro", href: "/designers/etro" },
        ],
      },
      {
        heading: "G–L",
        links: [
          { label: "Givenchy", href: "/designers/givenchy" },
          { label: "Jil Sander", href: "/designers/jil-sander" },
          { label: "Lemaire", href: "/designers/lemaire" },
          { label: "Loewe", href: "/designers/loewe" },
        ],
      },
      {
        heading: "M–Z",
        links: [
          { label: "Marni", href: "/designers/marni" },
          { label: "Prada", href: "/designers/prada" },
          { label: "Valentino", href: "/designers/valentino" },
          { label: "Tom Ford", href: "/designers/tom-ford" },
        ],
      },
    ],
  },
  {
    id: "men-sale",
    label: "Sale",
    href: "/sale/men",
    isSale: true,
    columns: [
      {
        heading: "products Sale",
        links: [
          { label: "All Men's Sale", href: "/sale/men" },
          { label: "Clothing Sale", href: "/sale/men/clothing" },
          { label: "Shoes Sale", href: "/sale/men/shoes" },
          { label: "Bags Sale", href: "/sale/men/bags" },
        ],
      },
      {
        heading: "By Discount",
        links: [
          { label: "Up to 30% off", href: "/sale/men?discount=30" },
          { label: "Up to 50% off", href: "/sale/men?discount=50" },
          { label: "Up to 70% off", href: "/sale/men?discount=70" },
        ],
      },
    ],
    bannerLabel: "Up to 70% off selected styles →",
    bannerHref: "/sale/men",
  },
];

// ─── KIDS categories ──────────────────────────────────────────────────────────
const KIDS_CATEGORIES: MegaMenuCategory[] = [
  {
    id: "kids-new-in",
    label: "New In",
    href: "/products/kids/new-in",
    columns: [
      {
        heading: "Category",
        links: [
          { label: "View All", href: "/products/kids/new-in" },
          { label: "Girls (0–6)", href: "/products/kids/girls/0-6" },
          { label: "Girls (6–14)", href: "/products/kids/girls/6-14" },
          { label: "Boys (0–6)", href: "/products/kids/boys/0-6" },
          { label: "Boys (6–14)", href: "/products/kids/boys/6-14" },
        ],
      },
      {
        heading: "Designer",
        links: [
          { label: "Bonpoint", href: "/designers/bonpoint" },
          { label: "Molo", href: "/designers/molo" },
          { label: "Mini Rodini", href: "/designers/mini-rodini" },
          { label: "Versace Kids", href: "/designers/versace-kids" },
        ],
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "kids-girls",
    label: "Girls",
    href: "/products/kids/girls",
    columns: [
      {
        heading: "Clothing",
        links: [
          { label: "All Girls", href: "/products/kids/girls" },
          { label: "Dresses", href: "/products/kids/girls/dresses" },
          { label: "Tops", href: "/products/kids/girls/tops" },
          { label: "Trousers", href: "/products/kids/girls/trousers" },
          { label: "Outerwear", href: "/products/kids/girls/outerwear" },
        ],
      },
      {
        heading: "Accessories",
        links: [
          { label: "Bags", href: "/products/kids/girls/bags" },
          { label: "Shoes", href: "/products/kids/girls/shoes" },
          { label: "Accessories", href: "/products/kids/girls/accessories" },
        ],
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
  {
    id: "kids-boys",
    label: "Boys",
    href: "/products/kids/boys",
    columns: [
      {
        heading: "Clothing",
        links: [
          { label: "All Boys", href: "/products/kids/boys" },
          { label: "T-Shirts", href: "/products/kids/boys/t-shirts" },
          { label: "Trousers", href: "/products/kids/boys/trousers" },
          { label: "Outerwear", href: "/products/kids/boys/outerwear" },
          { label: "Knitwear", href: "/products/kids/boys/knitwear" },
        ],
      },
      {
        heading: "Accessories",
        links: [
          { label: "Bags", href: "/products/kids/boys/bags" },
          { label: "Shoes", href: "/products/kids/boys/shoes" },
          { label: "Accessories", href: "/products/kids/boys/accessories" },
        ],
      },
    ],
    ...FREE_DELIVERY_BANNER,
  },
];

// ─── GIFT categories ──────────────────────────────────────────────────────────
const GIFT_CATEGORIES: MegaMenuCategory[] = [
  {
    id: "gift-for-her",
    label: "For Her",
    href: "/gift/for-her",
    columns: [
      {
        heading: "By Category",
        links: [
          { label: "All Gifts for Her", href: "/gift/for-her" },
          { label: "Bags", href: "/gift/for-her/bags" },
          { label: "Jewellery", href: "/gift/for-her/jewellery" },
          { label: "Shoes", href: "/gift/for-her/shoes" },
          { label: "Scarves", href: "/gift/for-her/scarves" },
        ],
      },
      {
        heading: "By Price",
        links: [
          { label: "Under $250", href: "/gift/for-her?max=250" },
          { label: "Under $500", href: "/gift/for-her?max=500" },
          { label: "Under $1000", href: "/gift/for-her?max=1000" },
          { label: "Luxury Gifts", href: "/gift/for-her?min=1000" },
        ],
      },
    ],
    featured: [
      {
        label: "Gift Guide",
        href: "/editorial/gift-guide",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "Gift guide for her",
      },
    ],
  },
  {
    id: "gift-for-him",
    label: "For Him",
    href: "/gift/for-him",
    columns: [
      {
        heading: "By Category",
        links: [
          { label: "All Gifts for Him", href: "/gift/for-him" },
          { label: "Bags", href: "/gift/for-him/bags" },
          { label: "Accessories", href: "/gift/for-him/accessories" },
          { label: "Shoes", href: "/gift/for-him/shoes" },
          { label: "Knitwear", href: "/gift/for-him/knitwear" },
        ],
      },
      {
        heading: "By Price",
        links: [
          { label: "Under $250", href: "/gift/for-him?max=250" },
          { label: "Under $500", href: "/gift/for-him?max=500" },
          { label: "Under $1000", href: "/gift/for-him?max=1000" },
          { label: "Luxury Gifts", href: "/gift/for-him?min=1000" },
        ],
      },
    ],
  },
  {
    id: "gift-cards",
    label: "Gift Cards",
    href: "/gift-cards",
    columns: [
      {
        heading: "Gift Cards",
        links: [
          { label: "Digital Gift Card", href: "/gift-cards/digital" },
          { label: "Physical Gift Card", href: "/gift-cards/physical" },
          { label: "Check Balance", href: "/gift-cards/balance" },
        ],
      },
    ],
  },
];

// ─── SPECIAL categories ───────────────────────────────────────────────────────
const SPECIAL_CATEGORIES: MegaMenuCategory[] = [
  {
    id: "special-sale",
    label: "Sale",
    href: "/sale",
    isSale: true,
    columns: [
      {
        heading: "products Sale",
        links: [
          { label: "All Sale", href: "/sale" },
          { label: "Women's Sale", href: "/sale/women" },
          { label: "Men's Sale", href: "/sale/men" },
          { label: "Kids' Sale", href: "/sale/kids" },
        ],
      },
      {
        heading: "By Discount",
        links: [
          { label: "Up to 30% off", href: "/sale?discount=30" },
          { label: "Up to 50% off", href: "/sale?discount=50" },
          { label: "Up to 70% off", href: "/sale?discount=70" },
        ],
      },
    ],
    bannerLabel: "Up to 70% off selected styles →",
    bannerHref: "/sale",
  },
  {
    id: "special-capsule",
    label: "Capsule Collections",
    href: "/collections/capsule",
    columns: [
      {
        heading: "Collections",
        links: [
          { label: "Summer '25", href: "/collections/summer-25" },
          { label: "Resort", href: "/collections/resort" },
          { label: "Pre-Fall", href: "/collections/pre-fall" },
          { label: "Bridal", href: "/collections/bridal" },
        ],
      },
      {
        heading: "Collaborations",
        links: [
          { label: "Loewe × Howl's Moving Castle", href: "/collections/loewe-howl" },
          { label: "Jacquemus × Nike", href: "/collections/jacquemus-nike" },
        ],
      },
    ],
    featured: [
      {
        label: "Summer '25",
        href: "/collections/summer-25",
        imageSrc: "/images/all-product.jpg",
        imageAlt: "Summer 2025 capsule",
      },
    ],
  },
  {
    id: "special-sustainability",
    label: "Sustainability",
    href: "/sustainability",
    columns: [
      {
        heading: "Our Commitment",
        links: [
          { label: "Pre-Loved", href: "/sustainability/pre-loved" },
          { label: "Conscious Edit", href: "/sustainability/conscious" },
          { label: "Carbon Neutral Shipping", href: "/sustainability/shipping" },
        ],
      },
    ],
  },
];

// ─── Top-level gender tabs ────────────────────────────────────────────────────
export const GENDER_TABS: GenderTab[] = [
  {
    id: "women",
    label: "Women",
    href: "/products/women",
    categories: WOMEN_CATEGORIES,
  },
  {
    id: "men",
    label: "Men",
    href: "/products/men",
    categories: MEN_CATEGORIES,
  },
  {
    id: "kids",
    label: "Kids",
    href: "/products/kids",
    categories: KIDS_CATEGORIES,
  },
  {
    id: "gift",
    label: "Gift",
    href: "/gift",
    categories: GIFT_CATEGORIES,
  },
  {
    id: "special",
    label: "Special",
    href: "/special",
    categories: SPECIAL_CATEGORIES,
  },
];

// ─── Topbar rotating messages ─────────────────────────────────────────────────
export const TOPBAR_MESSAGES = [
  "Complimentary shipping on orders over $500",
  "Free returns within 30 days",
  "Exclusive access to new arrivals — Sign in",
];

// ─── Misc icon paths ──────────────────────────────────────────────────────────
export const emptyCart = "/icons/empty-cart.png";
