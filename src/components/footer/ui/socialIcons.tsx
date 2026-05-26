"use client"

import Link from "next/link";
import React from "react";
import {
  FaApple,
  FaGooglePlay,
  FaInstagram,
  FaPinterest,
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: <FaInstagram className="size-5" aria-hidden="true" />,
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: <FaPinterest className="size-5" aria-hidden="true" />,
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: <FaFacebookF className="size-5" aria-hidden="true" />,
  },
  {
    label: "X / Twitter",
    href: "https://x.com",
    icon: <FaXTwitter className="size-5" aria-hidden="true" />,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: <FaYoutube className="size-5" aria-hidden="true" />,
  },
];

const SocialIcons = () => {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.18em] font-medium text-foreground mb-4">
        Follow Us
      </h3>
      <div className="flex items-center gap-4">
        {SOCIAL_LINKS.map(({ label, href, icon }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
          >
            {icon}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SocialIcons;
