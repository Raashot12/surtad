"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { IconChevronRight, IconClock, IconMapPin, IconMenu2, IconMessageCircle, IconPhone, IconX } from "@tabler/icons-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { navLinks, PHONE_HREF, waLink, type NavKey } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeMenu, openMenu } from "@/store/slices/uiSlice";
import { buttonClass } from "@/components/ui/ButtonLink";

function currentKey(pathname: string): NavKey {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/quote")) return "quote";
  return "home";
}

export default function SiteHeader() {
  const current = currentKey(usePathname());
  const open = useAppSelector((s) => s.ui.menuOpen);
  const dispatch = useAppDispatch();
  const close = () => dispatch(closeMenu());

  return (
    <div className="sticky top-0 z-50 px-6 pt-4">
      <header className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 rounded-full border border-line bg-white/[0.88] py-2 pr-2 pl-4 shadow-raised backdrop-blur-[14px]">
        <Link href="/" aria-label="SURTAD home" className="block shrink-0">
          <Image src="/brand/surtad-logo-horizontal.svg" alt="SURTAD Furniture & Interiors" width={128} height={36} priority />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 max-[900px]:hidden">
          {navLinks.map((l) => {
            const on = l.key === current;
            return (
              <Link
                key={l.key}
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`link inline-flex h-10 items-center rounded-full px-3.5 text-sm leading-5 font-medium text-ink ${on ? "bg-tint" : ""}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener" className={buttonClass("soft", "sm", "px-4 max-[900px]:hidden")}>
            <IconMessageCircle size={18} stroke={2} aria-hidden />
            WhatsApp
          </a>
          <Link href="/quote" className={buttonClass("dark", "sm", "max-[900px]:hidden")}>
            Get a quote
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="menu-drawer"
            onClick={() => dispatch(openMenu())}
            className="btn btn-dark hidden size-11 bg-charcoal text-white max-[900px]:inline-flex"
          >
            <IconMenu2 size={20} stroke={2} aria-hidden />
          </button>
        </div>
      </header>

      <MobileMenu open={open} current={current} onClose={close} />
    </div>
  );
}

function MobileMenu({ open, current, onClose }: { open: boolean; current: NavKey; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // One timeline, played forward to open and reversed to close.
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const d = reduced ? 0 : 1;
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .set(root.current, { visibility: "visible" })
        .fromTo("[data-scrim]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 * d }, 0)
        .fromTo("[data-drawer]", { xPercent: 105 }, { xPercent: 0, duration: 0.4 * d, ease: "expo.out" }, 0)
        .fromTo("[data-drawer-link]", { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.3 * d, stagger: 0.045 * d }, 0.09 * d)
        .fromTo("[data-drawer-actions]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3 * d }, 0.26 * d);
      tl.current.eventCallback("onReverseComplete", () => {
        gsap.set(root.current, { visibility: "hidden" });
      });
    },
    { scope: root },
  );

  const wasOpen = useRef(false);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      wasOpen.current = true;
      // visible now (not on the next tick) so focus can land inside the dialog
      gsap.set(root.current, { visibility: "visible" });
      t.timeScale(1).play();
      closeBtn.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    t.timeScale(1.6).reverse();
    if (wasOpen.current) {
      wasOpen.current = false;
      document.querySelector<HTMLElement>('[aria-controls="menu-drawer"]')?.focus();
    }
  }, [open, onClose]);

  return (
    <div ref={root} className="invisible min-[901px]:hidden" aria-hidden={!open}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close menu"
        onClick={onClose}
        data-scrim
        className="fixed inset-0 z-[100] size-full cursor-pointer border-0 bg-black/50 p-0"
      />
      <div
        id="menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-drawer
        className="fixed top-2 right-2 bottom-2 z-[101] flex w-[min(360px,calc(100vw-16px))] flex-col overflow-y-auto rounded-panel bg-white shadow-float"
      >
        <div className="flex items-center justify-between gap-3 pt-3 pr-3 pb-2 pl-5">
          <Image src="/brand/surtad-logo-horizontal.svg" alt="SURTAD Furniture & Interiors" width={128} height={36} />
          <button ref={closeBtn} type="button" aria-label="Close menu" onClick={onClose} className="btn size-11 bg-tint text-ink">
            <IconX size={20} stroke={2} aria-hidden />
          </button>
        </div>

        <nav aria-label="Main, mobile" className="flex grow flex-col gap-1 px-3 py-4">
          {navLinks.map((l) => {
            const on = l.key === current;
            return (
              <Link
                key={l.key}
                href={l.href}
                onClick={onClose}
                aria-current={on ? "page" : undefined}
                data-drawer-link
                className={`flex min-h-[68px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-ink transition-colors hover:bg-black/[0.04] active:bg-black/[0.08] ${on ? "bg-tint" : ""}`}
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-2xl leading-8 font-normal tracking-[-0.01em]">{l.label}</span>
                  <span className="text-[13px] leading-[18px] text-ink-soft">{l.hint}</span>
                </span>
                <IconChevronRight size={20} stroke={2} className="shrink-0 text-ink-soft" aria-hidden />
              </Link>
            );
          })}
        </nav>

        <div data-drawer-actions className="mx-3 mb-3 flex flex-col gap-2.5 rounded-2xl bg-canvas p-4">
          <Link href="/quote" onClick={onClose} className={buttonClass("dark", "lg")}>
            Get a quote
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <a href={waLink()} target="_blank" rel="noopener" className={buttonClass("white", "md", "px-3 text-sm")}>
              <IconMessageCircle size={18} stroke={2} aria-hidden />
              WhatsApp
            </a>
            <a href={PHONE_HREF} className={buttonClass("white", "md", "px-3 text-sm")}>
              <IconPhone size={18} stroke={2} aria-hidden />
              Call
            </a>
          </div>
          <div className="flex flex-col gap-1.5 px-1 pt-1 text-[13px] leading-[18px] text-ink-soft">
            <p className="flex items-center gap-2">
              <IconClock size={16} stroke={2} className="shrink-0" aria-hidden />
              [Opening hours]
            </p>
            <p className="flex items-center gap-2">
              <IconMapPin size={16} stroke={2} className="shrink-0" aria-hidden />
              [Workshop address], Lagos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
