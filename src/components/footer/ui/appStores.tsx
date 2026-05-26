"use client";

import Link from "next/link";
import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";

interface AppLink {
  label: string;
  href: string;
  icon: React.ReactNode;
  sublabel: string;
}

const APP_LINKS: AppLink[] = [
  {
    label: "App Store",
    sublabel: "Download on the",
    href: "https://apps.apple.com",
    icon: <FaApple className="size-5 text-background" aria-hidden="true" />,
  },
  {
    label: "Google Play",
    sublabel: "Get it on",
    href: "https://play.google.com",
    icon: <FaGooglePlay className="size-5 text-background" aria-hidden="true" />,
  },
];

const AppDownloadButton: React.FC<AppLink> = ({
  label,
  sublabel,
  href,
  icon,
}) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${sublabel} ${label}`}
    className="group flex items-center gap-3 border border-border px-4 py-2.5 hover:border-foreground/40 hover:bg-foreground/90 transition-all duration-200 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-foreground bg-foreground text-background max-w-fit"
  >
    <span className="text-foreground/70 group-hover:text-foreground transition-colors">
      {icon}
    </span>
    <span className="flex flex-col leading-none">
      <span className="text-[10px] uppercase tracking-widest text-background/60">
        {sublabel}
      </span>
      <span className="text-sm font-medium mt-0.5">
        {label}
      </span>
    </span>
  </Link>
);

const AppStores = () => {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.18em] font-medium text-foreground mb-4">
        Download the App
      </h3>
      <div className="flex flex-wrap sm:flex-row md:flex-col gap-3">
        {APP_LINKS.map((app) => (
          <AppDownloadButton key={app.label} {...app} />
        ))}
      </div>
    </div>
  );
};

export default AppStores;
