# Outfit — Project File Structure

```
outfit/
├── app/                              # Next.js 14 App Router
│   ├── layout.tsx                    # Root layout (fonts, providers, header)
│   ├── page.tsx                      # Homepage
│   ├── globals.css                   # Global styles + CSS vars
│   ├── shop/
│   │   └── women/
│   │       ├── page.tsx              # Women's shop listing
│   │       └── [category]/
│   │           └── page.tsx          # Category page (e.g. /shop/women/bags)
│   ├── products/
│   │   └── [slug]/
│   │       └── page.tsx              # PDP — Product Detail Page
│   ├── designers/
│   │   └── page.tsx                  # Designer index
│   ├── sale/
│   │   └── page.tsx                  # Sale page
│   └── api/
│       ├── products/route.ts         # Products REST endpoint
│       ├── cart/route.ts             # Cart operations
│       └── wishlist/route.ts         # Wishlist operations
│
├── components/
│   ├── header/
│   │   ├── Header.tsx                # Root header orchestrator
│   │   ├── TopBar.tsx                # Shipping notice / locale bar
│   │   ├── MainNav.tsx               # Logo + icon actions row
│   │   ├── NavMenu.tsx               # Primary category navigation
│   │   ├── MegaMenu.tsx              # Animated mega dropdown (GSAP)
│   │   ├── MobileMenu.tsx            # Full-screen mobile drawer (Framer)
│   │   ├── SearchOverlay.tsx         # Full-screen search (Framer)
│   │   ├── CartDrawer.tsx            # Slide-in cart panel (Framer)
│   │   └── WishlistIcon.tsx          # Wishlist badge icon
│   │
│   ├── ui/                           # Shadcn base + custom primitives
│   │   ├── button.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── separator.tsx
│   │   └── skeleton.tsx
│   │
│   └── shared/
│       ├── Logo.tsx                  # Outfit wordmark SVG
│       ├── CurrencySelector.tsx      # Locale/currency switcher
│       └── ProductCard.tsx           # Shared product card
│
├── hooks/
│   ├── use-mobile.ts                 # Breakpoint detection hook
│   ├── use-scroll-lock.ts            # Body scroll lock for overlays
│   ├── use-outside-click.ts          # Click-outside dismissal
│   └── use-media-query.ts            # Generic media query hook
│
├── store/                            # Zustand stores
│   ├── useCartStore.ts               # Cart state (items, open/close)
│   ├── useWishlistStore.ts           # Wishlist state
│   ├── useUIStore.ts                 # Global UI (search, menus)
│   └── index.ts                      # Re-exports
│
├── lib/
│   ├── sanity/
│   │   ├── client.ts                 # Sanity client config
│   │   ├── queries.ts                # GROQ queries (products, nav, etc.)
│   │   └── schemas/
│   │       ├── product.ts
│   │       ├── category.ts
│   │       └── navigation.ts
│   └── prisma/
│       ├── client.ts                 # Prisma client singleton
│       └── schema.prisma             # DB schema (users, orders, etc.)
│
├── types/
│   ├── product.ts                    # Product, Variant, Image types
│   ├── navigation.ts                 # NavItem, MegaMenuColumn types
│   ├── cart.ts                       # CartItem, Cart types
│   └── index.ts                      # Re-exports
│
├── styles/
│   └── animations.css                # Custom GSAP / Framer keyframes
│
├── public/
│   └── fonts/                        # Self-hosted fonts if needed
│
├── tailwind.config.ts                # Tailwind + design tokens
├── next.config.ts                    # Next.js config
├── tsconfig.json
├── package.json
└── .env.local                        # Sanity, DB, Stripe keys
```

## Tech Stack
| Concern          | Tool                        |
|------------------|-----------------------------|
| Framework        | Next.js 14 (App Router)     |
| Styling          | Tailwind CSS v3             |
| UI Primitives    | Shadcn/ui (custom animated) |
| Animations       | GSAP + Framer Motion        |
| State            | Zustand                     |
| CMS              | Sanity v3                   |
| ORM / DB         | Prisma + PostgreSQL          |
| Fonts            | Playfair Display + Manrope  |

## Color Tokens (tailwind.config.ts)
- `primary`     → #0A0A0A (near-black)
- `secondary`   → #F5F4F0 (warm off-white)
- `muted`       → #9B9589 (warm gray)
- `accent`      → #C8A96E (warm gold)
- `destructive` → #B83232 (error red)
- `border`      → #E2E0DA
- `foreground`  → #0A0A0A
- `background`  → #FFFFFF