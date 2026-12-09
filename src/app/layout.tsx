import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Meadow & Milk | Artisanal Farm-to-Table Dairy E-Commerce",
    template: "%s | Meadow & Milk",
  },
  description:
    "Single-origin A2 Gir cow milk, hand-churned Vedic bilona ghee, cultured butter, and cave-aged cheeses delivered via 4°C cold-chain across India.",
  keywords: [
    "A2 milk",
    "bilona ghee",
    "cultured butter",
    "artisan cheese",
    "greek yogurt",
    "fresh paneer",
    "cold-chain dairy delivery",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#102d24] text-[#e9dfc9]">
        <AppProvider>
          <Suspense fallback={<div className="min-h-screen bg-[#102d24]" />}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </AppProvider>
      </body>
    </html>
  );
}
