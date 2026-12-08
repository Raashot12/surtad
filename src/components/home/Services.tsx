"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { serviceIntro, services, TRADE_LABEL, type Trade } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTrade } from "@/store/slices/homeSlice";
import PhotoFrame from "@/components/ui/PhotoFrame";
import Segmented from "@/components/ui/Segmented";

const tabs: { value: Trade; label: string }[] = [
  { value: "furniture", label: TRADE_LABEL.furniture },
  { value: "aluminium", label: TRADE_LABEL.aluminium },
];

export default function Services() {
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const trade = useAppSelector((s) => s.home.trade);
  const dispatch = useAppDispatch();

  // When the trade changes, the new set of cards deals in.
  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      if (!window.matchMedia(MOTION.ok).matches) return;
      gsap.fromTo(
        grid.current!.children,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.05 },
      );
    },
    { dependencies: [trade], scope: grid },
  );

  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-3">
            <h2 id="services-title" className="text-section font-normal">
              What we make
            </h2>
            <p className="text-base leading-6 text-ink-soft">{serviceIntro[trade]}</p>
            <a href="#" className="self-start text-sm leading-5 font-medium text-ink underline underline-offset-4">
              Download our catalogue (PDF) [add file]
            </a>
          </div>
          <Segmented label="Service type" options={tabs} value={trade} onChange={(v) => dispatch(setTrade(v))} />
        </div>

        <div ref={grid} className="rail grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-x-6 gap-y-10">
          {services[trade].map((s) => (
            <article key={s.title} data-reveal className="flex flex-col gap-4">
              <PhotoFrame photo={s} trade={trade} sizes="(max-width: 640px) 82vw, (max-width: 1100px) 50vw, 420px" />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl leading-7 font-semibold">{s.title}</h3>
                <p className="text-sm leading-5 text-ink-soft">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
