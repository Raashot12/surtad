import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import StoreProvider from "@/store/StoreProvider";
import SmoothScroll from "@/components/motion/SmoothScroll";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import "./globals.css";

const figtree = localFont({
  src: [
    { path: "../fonts/figtree-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/figtree-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/figtree-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/figtree-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SURTAD Furniture & Interiors | Furniture, aluminium windows and doors in Lagos",
    template: "%s | SURTAD Furniture & Interiors",
  },
  description:
    "Custom furniture, aluminium windows, doors, partitions and glass work. We measure on site, build in our workshop and install, so you deal with one team.",
};

export const viewport: Viewport = {
  themeColor: "#f1f1f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.variable} suppressHydrationWarning>
      <body>
        {/* Hide the hero's intro elements before first paint (only when motion is allowed).
            The hero removes the class once GSAP owns them; a timer is the safety net. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(matchMedia('(prefers-reduced-motion: no-preference)').matches){var d=document.documentElement;d.classList.add('intro-pending');setTimeout(function(){d.classList.remove('intro-pending')},2500)}",
          }}
        />
        <StoreProvider>
          <SmoothScroll />
          <SiteHeader />
          {children}
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
