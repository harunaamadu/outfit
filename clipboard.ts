// data/navigation.ts

import type { NavItem } from "@/types";

// ─── Women's navigation ──────────────────────────────────────────
export const WOMEN_NAV: NavItem[] = [
  {
    id: "new-in",
    label: "New In",
    href: "/shop/women/new-in",
    megaMenu: {
      columns: [
        {
          heading: "Shop by Category",
          links: [
            { label: "View All New Arrivals", href: "/shop/women/new-in" },
            { label: "Clothing", href: "/shop/women/new-in/clothing" },
            { label: "Bags", href: "/shop/women/new-in/bags" },
            { label: "Shoes", href: "/shop/women/new-in/shoes" },
            { label: "Accessories", href: "/shop/women/new-in/accessories" },
            { label: "Jewelry", href: "/shop/women/new-in/jewelry" },
          ],
        },
        {
          heading: "Shop by Designer",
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
      bannerLabel: "Free delivery on orders over $500",
      bannerHref: "/shipping",
    },
  },
  {
    id: "clothing",
    label: "Clothing",
    href: "/shop/women/clothing",
    megaMenu: {
      columns: [
        {
          heading: "Tops",
          links: [
            { label: "All Tops", href: "/shop/women/clothing/tops" },
            { label: "Blouses", href: "/shop/women/clothing/blouses" },
            { label: "T-Shirts", href: "/shop/women/clothing/t-shirts" },
            { label: "Knitwear", href: "/shop/women/clothing/knitwear" },
            { label: "Bodysuits", href: "/shop/women/clothing/bodysuits" },
          ],
        },
        {
          heading: "Bottoms",
          links: [
            { label: "Trousers", href: "/shop/women/clothing/trousers" },
            { label: "Skirts", href: "/shop/women/clothing/skirts" },
            { label: "Jeans", href: "/shop/women/clothing/jeans" },
            { label: "Shorts", href: "/shop/women/clothing/shorts" },
          ],
        },
        {
          heading: "Dresses & Suits",
          links: [
            { label: "Dresses", href: "/shop/women/clothing/dresses" },
            { label: "Jumpsuits", href: "/shop/women/clothing/jumpsuits" },
            { label: "Suits", href: "/shop/women/clothing/suits" },
            { label: "Co-ords", href: "/shop/women/clothing/co-ords" },
          ],
        },
        {
          heading: "Outerwear",
          links: [
            { label: "Coats", href: "/shop/women/clothing/coats" },
            { label: "Jackets", href: "/shop/women/clothing/jackets" },
            { label: "Blazers", href: "/shop/women/clothing/blazers" },
          ],
        },
      ],
    },
  },
  {
    id: "shoes",
    label: "Shoes",
    href: "/shop/women/shoes",
    megaMenu: {
      columns: [
        {
          heading: "Category",
          links: [
            { label: "All Shoes", href: "/shop/women/shoes" },
            { label: "Heels", href: "/shop/women/shoes/heels" },
            { label: "Flats", href: "/shop/women/shoes/flats" },
            { label: "Boots", href: "/shop/women/shoes/boots" },
            { label: "Sneakers", href: "/shop/women/shoes/sneakers" },
            { label: "Sandals", href: "/shop/women/shoes/sandals" },
            { label: "Mules", href: "/shop/women/shoes/mules" },
          ],
        },
        {
          heading: "Designers",
          links: [
            { label: "Manolo Blahnik", href: "/designers/manolo-blahnik" },
            { label: "Aquazzura", href: "/designers/aquazzura" },
            { label: "Gianvito Rossi", href: "/designers/gianvito-rossi" },
            { label: "Roger Vivier", href: "/designers/roger-vivier" },
            { label: "Valentino", href: "/designers/valentino" },
          ],
        },
      ],
    },
  },
  {
    id: "bags",
    label: "Bags",
    href: "/shop/women/bags",
    megaMenu: {
      columns: [
        {
          heading: "Style",
          links: [
            { label: "All Bags", href: "/shop/women/bags" },
            { label: "Shoulder Bags", href: "/shop/women/bags/shoulder" },
            { label: "Tote Bags", href: "/shop/women/bags/totes" },
            { label: "Mini Bags", href: "/shop/women/bags/mini" },
            { label: "Clutches", href: "/shop/women/bags/clutches" },
            { label: "Belt Bags", href: "/shop/women/bags/belt-bags" },
            { label: "Backpacks", href: "/shop/women/bags/backpacks" },
          ],
        },
        {
          heading: "Designers",
          links: [
            { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
            { label: "Loewe", href: "/designers/loewe" },
            { label: "Prada", href: "/designers/prada" },
            { label: "Celine", href: "/designers/celine" },
            { label: "Jacquemus", href: "/designers/jacquemus" },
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
    },
  },
  {
    id: "accessories",
    label: "Accessories",
    href: "/shop/women/accessories",
    megaMenu: {
      columns: [
        {
          heading: "Accessories",
          links: [
            { label: "Sunglasses", href: "/shop/women/accessories/sunglasses" },
            { label: "Scarves", href: "/shop/women/accessories/scarves" },
            { label: "Belts", href: "/shop/women/accessories/belts" },
            { label: "Hats", href: "/shop/women/accessories/hats" },
            { label: "Gloves", href: "/shop/women/accessories/gloves" },
          ],
        },
        {
          heading: "Jewelry",
          links: [
            { label: "Necklaces", href: "/shop/women/jewelry/necklaces" },
            { label: "Earrings", href: "/shop/women/jewelry/earrings" },
            { label: "Rings", href: "/shop/women/jewelry/rings" },
            { label: "Bracelets", href: "/shop/women/jewelry/bracelets" },
          ],
        },
      ],
    },
  },
  {
    id: "designers",
    label: "Designers",
    href: "/designers",
    megaMenu: {
      columns: [
        {
          heading: "A-F",
          links: [
            { label: "Acne Studios", href: "/designers/acne-studios" },
            { label: "Bottega Veneta", href: "/designers/bottega-veneta" },
            { label: "Celine", href: "/designers/celine" },
            { label: "Dries Van Noten", href: "/designers/dries-van-noten" },
            { label: "Etro", href: "/designers/etro" },
          ],
        },
        {
          heading: "G-L",
          links: [
            { label: "Givenchy", href: "/designers/givenchy" },
            { label: "Jacquemus", href: "/designers/jacquemus" },
            { label: "Jil Sander", href: "/designers/jil-sander" },
            { label: "Lemaire", href: "/designers/lemaire" },
            { label: "Loewe", href: "/designers/loewe" },
          ],
        },
        {
          heading: "M-Z",
          links: [
            { label: "Marni", href: "/designers/marni" },
            { label: "Prada", href: "/designers/prada" },
            { label: "The Row", href: "/designers/the-row" },
            { label: "Totême", href: "/designers/toteme" },
            { label: "Valentino", href: "/designers/valentino" },
          ],
        },
      ],
    },
  },
  {
    id: "sale",
    label: "Sale",
    href: "/sale",
    megaMenu: {
      columns: [
        {
          heading: "Shop Sale",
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
      ],
    },
  },
];

// ─── Top bar messages (rotating) ────────────────────────────────
export const TOPBAR_MESSAGES = [
  "Complimentary shipping on orders over $500",
  "Free returns within 30 days",
  "Exclusive access to new arrivals — Sign in",
];

// ——— Icons —————————————————————————————————————————————————————————
export const emptyCart = "/icons/empty-cart.png"




import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
 
// Each page customises only what it needs — the rest inherits from baseMetadata.
// The title automatically becomes "Women — Outfit" via the template.
 
export const metadata: Metadata = createMetadata({
  title: "Women",
  description: "Shop the latest women's fashion — dresses, tops, and more.",
});
 
export default function WomenPage() {
  return <main>{/* page content */}</main>;
}