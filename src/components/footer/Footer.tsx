import React from "react";
import Newsletter from "./Newsletter";
import { WEBSITE_NAME } from "@/data/navigation";
import SocialIcons from "./ui/socialIcons";
import AppStores from "./ui/appStores";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

// ─── Static Data ──────────────────────────────────────────────────────────────

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Customer Service",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Gift Card & Store Credit", href: "/gift-cards" },
      { label: "Payment", href: "/payment" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns & Exchanges", href: "/returns" },
    ],
  },
  {
    heading: "About Us",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "The App", href: "/app" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Press & Events", href: "/press" },
      { label: "Careers", href: "/careers" },
      { label: "Investor Relations", href: "/investors" },
      { label: "Affiliates", href: "/affiliates" },
    ],
  },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Imprint", href: "/imprint" },
];

const CURRENT_YEAR = new Date().getFullYear();

// ─── Sub-components ──────────────────────────────────────────────────────────

const FooterLinkColumn: React.FC<FooterColumn> = ({ heading, links }) => (
  <nav aria-labelledby={`footer-col-${heading.replace(/\s+/g, "-").toLowerCase()}`}>
    <h3
      id={`footer-col-${heading.replace(/\s+/g, "-").toLowerCase()}`}
      className="text-xs uppercase tracking-[0.18em] font-medium text-foreground mb-4"
    >
      {heading}
    </h3>
    <ul className="flex flex-col gap-2.5">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

// ─── Footer ───────────────────────────────────────────────────────────────────

const Footer: React.FC = () => {
  return (
    <footer className="bg-accent w-full border-t border-border">
      {/* Newsletter */}
      <Newsletter />

      {/* Main grid */}
      <div className="max-w-360 w-full mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 xl:gap-16">
          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <FooterLinkColumn key={col.heading} {...col} />
          ))}

          {/* App + Social column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-8">
            {/* App downloads */}
            <AppStores />

            {/* Social links */}
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-border">
        <div className="max-w-360 w-full mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {LEGAL_LINKS.map(({ label, href }, i) => (
              <React.Fragment key={label}>
                <a
                  href={href}
                  className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  {label}
                </a>
                {i < LEGAL_LINKS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-border select-none hidden sm:inline"
                  >
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
          <p className="text-center sm:text-right shrink-0">
            &copy; 2006–{CURRENT_YEAR}{" "}
            <span className="font-medium text-foreground">{WEBSITE_NAME}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;