"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { steps } from "@/lib/content";

/** Six steps; each top rule draws itself in sequence as the list scrolls through. */
export default function Process() {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        gsap.fromTo(
          "[data-rule]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            stagger: 0.25,
            scrollTrigger: { trigger: list.current, start: "top 85%", end: "bottom 55%", scrub: 0.5 },
          },
        );
      });
    },
    { scope: list },
  );

  return (
    <section id="process" aria-labelledby="process-title" className="section-y bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <div data-reveal className="flex max-w-[680px] flex-col gap-3">
          <h2 id="process-title" className="text-section font-normal">
            How a job runs
          </h2>
          <p className="text-base leading-6 text-ink-soft">
            The same six steps for a single wardrobe or a whole building, with one contact person from start to finish.
          </p>
        </div>
        <ol ref={list} className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-6 gap-y-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col gap-3 pt-5">
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-line" />
              <span aria-hidden data-rule className="absolute inset-x-0 top-0 h-0.5 origin-left bg-charcoal" />
              <span aria-hidden className="text-sm leading-5 font-semibold text-ink-soft">
                {i + 1}
              </span>
              <h3 className="text-[17px] leading-6 font-semibold">{s.title}</h3>
              <p className="text-sm leading-5 text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
