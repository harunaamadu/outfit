import React from "react";
import { Title } from "./ui";
import ProductGrid from "../product/ProductGrid";
import { getProducts } from "@/lib/fetch";

const SaleTitle = () => {
  return {
    title: "Season",
    highlight: "Sale",
    label: "View All",
    href: "/products?sale=true",
    subtitle: "Discover discounted statement pieces and limited-time markdowns across the collection.",
  };
};

const newProducts = getProducts({ isSale: true });

const Sale = () => {
  return (
    <section className="w-full min-h-full">
      <div className="max-w-360 w-full mx-auto px-4 md:px-8 py-8 md:py-12">
        <Title {...SaleTitle()} />

        <div className="flex w-full">
          <ProductGrid products={newProducts} />
        </div>
      </div>
    </section>
  );
};

export default Sale;
