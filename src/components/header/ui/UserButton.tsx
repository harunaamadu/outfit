"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { showToast } from "@/lib/toast";
import { HugeiconsIcon } from "@hugeicons/react";
import { User03Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

const UserButton = () => {
  const { data: session } = useSession();

  async function handleSignOut() {
    showToast.signedOut();
    await signOut({ callbackUrl: "/" });
  }

  return (
    <>
      {session ? (
        <div className="hidden md:flex items-center gap-5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 text-sm tracking-wide hover:text-primary transition-colors">
                <div className="flex items-center gap-2">
                  {session.user.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name ?? ""}
                      width={28}
                      height={28}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-stone-500 font-medium">
                      {session.user.name?.[0]?.toUpperCase() ?? "?"}
                    </span>
                  )}
                  <div className="flex flex-col text-start">
                    <p>Welcome, {session.user?.name?.split(" ")[0]}</p>
                    <span className="text-slate-400 text-xs">
                      Manage account ▾
                    </span>
                  </div>
                </div>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-40" align="start">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>

                <DropdownMenuItem asChild>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    Dashboard
                    <DropdownMenuShortcut>⇧⌘D</DropdownMenuShortcut>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/dashboard/wishlist" className="cursor-pointer">
                    Wishlist
                    <DropdownMenuShortcut>⇧⌘W</DropdownMenuShortcut>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/dashboard/orders" className="cursor-pointer">
                    Orders
                    <DropdownMenuShortcut>⇧⌘O</DropdownMenuShortcut>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/settings" className="cursor-pointer">
                    Settings
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                  <Link href="/contact" className="cursor-pointer">
                    Contact
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  asChild
                  disabled={session.user.role !== "ADMIN"}
                  className={session.user.role !== "ADMIN" ? "hidden" : ""}
                >
                  <Link href="/admin" className="cursor-pointer">
                    Admin
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <button
                    onClick={handleSignOut}
                    className="text-destructive w-full text-left"
                  >
                    Sign out
                  </button>
                  <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : (
        <Link href="/login" className="hidden md:block text-sm">
          <Button
            variant={`ghost`}
            className="gap-1.5 xl:size-9 xl:min-w-fit!"
          >
            <HugeiconsIcon
              icon={User03Icon}
              size={24}
              color="currentColor"
              strokeWidth={1.5}
              className="inline xl:hidden"
            />

            <span className="hidden xl:inline tracking-widest uppercase">sign in</span>
          </Button>
        </Link>
      )}
    </>
  );
};

export default UserButton;
