import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  JetBrains_Mono,
  Inter,
  Raleway,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header/Header";
import { CartDrawer } from "@/components/header/ui/CartDrawer";
import MobileMenu from "@/components/header/ui/MobileMenu";
import { SearchOverlay } from "@/components/header/ui/SearchOverlay";
import AuthProvider from "@/components/providers/AuthProvider";
import { Toaster } from "@/components/ui/sonner";
import { baseMetadata } from "@/lib/metadata";
import Footer from "@/components/footer/Footer";

const ralewayHeading = Raleway({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        jetbrainsMono.variable,
        "font-sans",
        inter.variable,
        ralewayHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <Header />
          <TooltipProvider>
            {children}
            <CartDrawer />
            <MobileMenu />
            <SearchOverlay />
          </TooltipProvider>
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast:
                  "font-sans border border-stone-200 bg-white text-stone-900 shadow-lg rounded-none",
                title: "text-xs tracking-[0.2em] uppercase font-medium",
                description: "text-xs text-stone-500 tracking-wide",
                success: "border-l-2 border-l-lime-500",
                error: "border-l-2 border-l-destructive",
                info: "border-l-2 border-l-cyan-600",
              },
            }}
          />
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
