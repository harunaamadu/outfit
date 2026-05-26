"use client";

import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Reveal } from "@/components/animations/reveal";

interface TitleProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  className?: string;
  label?: string;
  href?: string;
  dashSpace?: boolean;
}

const Title = ({
  title,
  highlight,
  subtitle,
  className,
  label,
  href,
  dashSpace = false,
}: TitleProps) => {
  return (
    <Reveal
      as={`div`}
      _staggerDelay={0.55}
      duration={0.65}
      distance={16}
      direction="up"
    >
      <div
        className={cn(
          "flex justify-between gap-4 mb-4 md:mb-6",
          subtitle ? "items-end" : "items-center",
          !subtitle && "justify-center text-center",
          className,
        )}
      >
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-bold font-heading uppercase flex items-center whitespace-pre-wrap">
            {title}{dashSpace === false && " "}
            {highlight && <span className="text-primary">{highlight}</span>}
          </h2>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
        {label && href && (
          <Link
            href={href}
            className="flex items-center gap-2 hover:text-primary"
          >
            {label}{" "}
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={18}
              color="currentColor"
              strokeWidth={1.5}
            />
          </Link>
        )}
      </div>
    </Reveal>
  );
};

export default Title;
