import React from "react";
import { Title } from "./ui";
import { WEBSITE_NAME } from "@/data/navigation";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "../ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import Image from "next/image";

const experienceTitle = () => {
  return {
    title: WEBSITE_NAME + " - " + "luxury and designer fashion",
    spaceText: "-" as const,
  };
};

const experiences = [
  {
    title: "A luxury shopping experience",
    contentList: [
      "The finest edit of more than 200 international luxury brands",
      "900 new arrivals each week directly from the runway",
      "Well-curated selection of items for a boutique-like shopping experience",
      "Exclusive designer collaborations and capsule collections you will not find anywhere else",
    ],
  },
  {
    title: "Service and quality",
    contentList: [
      "Authentic products guaranteed",
      "Free returns and exchanges within 30 days",
      "Exceptional customer service available 24 hours a day, 7 days a week in 13 different languages",
    ],
  },
];

const services = [
  {
    icon: "https://www.mytheresa.com/content/80/80/30/909cd113-be1f-418a-9664-e9387dc767ce.png",
    title: "The finest edit in luxury",
    text: "Finest edit of more than 200 international luxury brands",
  },
  {
    icon: "https://www.mytheresa.com/content/80/80/30/22cb0ec6-e426-4579-a283-5e4705cce512.png",
    title: "Designer collaborations",
    text: "Exclusive capsule collections that you won't find anywhere else",
  },
  {
    icon: "https://www.mytheresa.com/content/80/80/30/b579a4c8-dfa7-49d4-b719-f4f8b5453aa3.png",
    title: "Fast delivery",
    text: "Delivery to over 130 countries",
  },
];

const Experience = () => {
  return (
    <section className="w-full min-h-full">
      <div className="max-w-300 w-full mx-auto px-4 md:px-8 py-8 md:py-12">
        <Title {...experienceTitle()} />

        <Collapsible className="p-6 data-[state=open]:bg-muted/15">
          <div className="relative flex w-full flex-col items-center justify-center gap-10">
            <p className="text-justify text-accent-foreground/80 leading-7">
              {WEBSITE_NAME} is the trusted destination for discovering the
              finest selection of luxury fashion. Our buying team travels the
              globe with a simple mission: to bring international fashion&apos;s
              finest directly to your doorstep. With runway-fresh arrivals every
              week, an intuitive platform, and seamless shopping on the go, we
              create a boutique-like experience from anywhere.
            </p>

            <div className="grid w-full gap-6 md:grid-cols-2 text-justify">
              {experiences.map((experience) => (
                <div
                  key={experience.title}
                  className="flex flex-col gap-4 p-6 md:p-8"
                >
                  <h3 className="font-heading text-lg font-semibold uppercase tracking-[0.12em]">
                    {experience.title}
                  </h3>
                  <ul className="flex flex-col gap-3 text-sm leading-6 text-accent-foreground/80">
                    {experience.contentList.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <span className="absolute left-0 bottom-0 block w-full h-16 bg-linear-to-b from-transparent via-white to-white data-[state=open]:opacity-0" />

            <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
              <p className="flex flex-col gap-3 text-justify text-accent-foreground/80 leading-7">
                <span>
                  Whether you are looking for the latest Bottega Veneta pouch
                  for everyday wear, Jimmy Choo heels for an upcoming wedding,
                  or a Burberry scarf to gift a friend, our edit comprises the
                  key pieces that you need for an elegant season ahead. With our
                  assortment of timeless items and exclusive capsule
                  collections, which includes everything from the understated
                  luxury of Loro Piana and avant-garde appeal of Maison
                  Margiela, to Saint Laurent bags and time-honored Gucci
                  loafers; you are certain to find everything you want to build
                  your dream closet.
                </span>
                <span>
                  Get inspired by our coveted edit, which makes occasion
                  dressing easy by breaking down our buy into easy-to-shop
                  categories such as fashion sneakers or exquisite gowns. Delve
                  into our exclusive selection of designer must-haves. Our
                  exceptional customer service team is here to help you through
                  every step of the order process, and beyond, to make sure you
                  start every day dressed to conquer.
                </span>
                <span>
                  Shop with us and discover why Mytheresa is your final
                  destination for online shopping for women.
                </span>
              </p>
            </CollapsibleContent>
          </div>

          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="group w-full text-center hover:cursor-n-resize"
            >
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
                className="group-data-[state=open]:rotate-180"
              />
            </Button>
          </CollapsibleTrigger>
        </Collapsible>

        <div className="flex flex-wrap items-start justify-center w-full gap-6 md:grid-cols-2 text-center">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col items-center gap-4 p-6 md:p-8 max-w-xs"
            >
              <div className="w-20 aspect-square">
                <img
                  src={service.icon}
                  alt="service icon"
                  sizes="176px"
                  className="object-cover w-full"
                />
              </div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em]">
                {service.title}
              </h3>
              <p className="flex flex-col gap-3 text-sm leading-6 text-accent-foreground/80">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
