"use client";

import { useRef } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";
import { faqs } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFaq } from "@/store/slices/homeSlice";

export default function Faq() {
  const listRef = useRef<HTMLDivElement>(null);
  const open = useAppSelector((s) => s.home.openFaq);
  const dispatch = useAppDispatch();

  // The answer that just opened unfolds; the rest of the page re-measures after.
  useGSAP(
    () => {
      const el = open >= 0 ? listRef.current?.querySelector<HTMLElement>(`#faq-a-${open}`) : null;
      if (!el || !window.matchMedia(MOTION.ok).matches) {
        ScrollTrigger.refresh();
        return;
      }
      gsap.fromTo(
        el,
        { height: 0, autoAlpha: 0 },
        {
          height: "auto",
          autoAlpha: 1,
          duration: 0.35,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(el, { clearProps: "height" });
            ScrollTrigger.refresh();
          },
        },
      );
    },
    { dependencies: [open], scope: listRef },
  );

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12">
        <div data-reveal className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <h2 id="faq-title" className="text-section font-normal">
            Questions people ask
          </h2>
          <p className="max-w-[400px] text-base leading-6 text-ink-soft">
            Can&apos;t see yours? Send it on WhatsApp with a photo of the space and we&apos;ll reply there.
          </p>
        </div>
        <div ref={listRef} data-reveal className="flex min-w-0 flex-[2_1_520px] flex-col border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => dispatch(toggleFaq(i))}
                    className="btn flex min-h-16 w-full justify-between rounded-[10px] border-0 bg-transparent px-1 py-4 text-left text-[17px] leading-6 font-semibold text-ink"
                  >
                    {f.q}
                    <IconChevronDown
                      size={20}
                      stroke={2}
                      aria-hidden
                      className={`shrink-0 transition-transform duration-[165ms] ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-a-${i}`} className="overflow-hidden">
                    <p className="max-w-[640px] px-1 pb-5 text-base leading-6 text-ink-soft">{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
