"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOTION } from "@/lib/gsap";
import { useAppSelector } from "@/store/hooks";

/**
 * Lenis smooths the wheel, GSAP's ticker drives Lenis, and ScrollTrigger reads
 * Lenis. Native scroll stays the source of truth, so the sticky header, anchors
 * and fixed drawers behave normally. Off entirely for reduced motion.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const locked = useAppSelector((s) => s.ui.menuOpen || s.ui.openProjectId !== null);

  useEffect(() => {
    if (!window.matchMedia(MOTION.ok).matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Freeze the page behind the menu and the project drawer.
  useEffect(() => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }, [locked]);

  // Quiet section reveals, collected again on every route.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION.ok, () => {
      // Only what is still below the fold; content already on screen never blinks out.
      const els = gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
      if (!els.length) return;
      gsap.set(els, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(els, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => {
      window.clearTimeout(refresh);
      mm.revert();
    };
  }, [pathname]);

  return null;
}
