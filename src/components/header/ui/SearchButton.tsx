"use client";

import { Search02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store";

const SearchButton = () => {
  const toggleSearch = useUIStore((state) => state.toggleSearch);

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      onClick={toggleSearch}
      aria-label="Open search"
      className="relative"
    >
      <HugeiconsIcon
        icon={Search02Icon}
        size={18}
        color="currentColor"
        strokeWidth={1.5}
      />
    </Button>
  );
};

export default SearchButton;
