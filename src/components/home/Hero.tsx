"use client";

import Image from "next/image";
import { useRef } from "react";
import { IconCheck, IconMessageCircle } from "@tabler/icons-react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { doors, promises, waLink } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTrade } from "@/store/slices/homeSlice";
import ButtonLink from "@/components/ui/ButtonLink";
import { ExampleBadge } from "@/components/ui/PhotoFrame";
import TradeTag from "@/components/ui/TradeTag";

const HEADLINE = "We make the furniture inside your space, and the windows and doors around it.";

/**
 * Hero: the two "doors" (furniture, aluminium and glass). Depth comes from four
 * planes moving at different rates as the page scrolls away: the photo settles
 * slowest, the panel holds, the white card rides forward, the headline recedes.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const trade = useAppSelector((s) => s.home.trade);
  const dispatch = useAppDispatch();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ desktop: MOTION.desktop, mobile: MOTION.mobile }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };

        // Opening: words rise out of their line boxes, then the doors arrive.
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo("[data-word]", { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.035 }, 0)
          .fromTo("[data-intro]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.35)
          .fromTo("[data-door]", { autoAlpha: 0, y: 56 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.12 }, 0.45)
          .fromTo("[data-door-photo]", { scale: 1.3 }, { scale: 1.12, duration: 1.8, ease: "power3.out" }, 0.45)
          .fromTo("[data-door-card]", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.8);
        // GSAP now holds the start states inline, so the pre-paint guard can go.
        document.documentElement.classList.remove("intro-pending");

        // Leaving: each plane travels at its own rate.
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 0, end: "bottom top", scrub: 0.6 },
            defaults: { ease: "none" },
          })
          .to("[data-hero-copy]", { y: desktop ? -90 : -40, autoAlpha: 0.25 }, 0)
          .to("[data-door-photo]", { yPercent: desktop ? 9 : 5, scale: 1, immediateRender: false }, 0)
          .to("[data-door-card]", { y: desktop ? -56 : -24 }, 0);
      });

      // Reduced motion: everything visible, nothing moves.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        document.documentElement.classList.remove("intro-pending");
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="px-6 pt-[clamp(48px,6vw,88px)] pb-[clamp(48px,5vw,72px)]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[clamp(32px,4vw,56px)]">
        <div data-hero-copy className="flex max-w-[1000px] flex-col gap-6 will-change-transform">
          <h1 id="hero-title" className="text-display font-normal">
            {HEADLINE.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-top -mb-[0.1em]">
                <span data-word className="inline-block">
                  {w}
                  {" "}
                </span>
              </span>
            ))}
          </h1>
          <p data-intro className="max-w-[640px] text-[17px] leading-7 text-ink-soft">
            Custom furniture, aluminium windows, doors, partitions and glass work. We measure on site, build in our workshop and
            install, so you deal with one team from first visit to final fitting.
          </p>
          <div data-intro className="flex flex-wrap gap-3 pt-2 max-sm:flex-col max-sm:items-stretch">
            <ButtonLink href="/quote">Request a quote</ButtonLink>
            <ButtonLink href={waLink()} tone="soft" className="px-[22px]">
              <IconMessageCircle size={18} stroke={2} aria-hidden />
              Chat on WhatsApp
            </ButtonLink>
          </div>
          <ul data-intro className="flex flex-wrap gap-x-6 gap-y-2">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm leading-5 text-ink-soft">
                <IconCheck size={16} stroke={2.5} className="text-success" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex h-[clamp(420px,40vw,580px)] gap-4 max-sm:h-auto max-sm:flex-col">
          {doors.map((d, i) => {
            const on = trade === d.key;
            return (
              <button
                key={d.key}
                type="button"
                data-door
                aria-expanded={on}
                aria-controls="services"
                onClick={() => dispatch(setTrade(d.key))}
                className={`relative flex min-h-[360px] min-w-0 cursor-pointer items-end overflow-hidden rounded-panel border-0 p-4 text-left transition-[flex-grow] duration-[400ms] ease-out-soft max-sm:!flex-auto ${
                  on ? "flex-[1.7_1_0%]" : "flex-[1_1_0%]"
                } ${d.key === "furniture" ? "bg-photo-wood" : "bg-photo-metal"}`}
              >
                <span data-door-photo className="absolute inset-0 origin-bottom will-change-transform">
                  <Image
                    src={d.src}
                    alt={d.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 640px) 100vw, 60vw"
                    className="object-cover"
                  />
                </span>
                {d.example && <ExampleBadge className="top-5 right-5" />}
                <span
                  data-door-card
                  className="relative flex w-[min(100%,440px)] flex-col gap-3 rounded-card bg-white p-6 shadow-raised will-change-transform"
                >
                  <TradeTag trade={d.key} />
                  <span className="text-door font-normal text-ink">{d.title}</span>
                  <span className="text-sm leading-5 text-ink-soft">{d.items}</span>
                  <span className="text-sm leading-5 font-medium text-ink">See what we make</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
