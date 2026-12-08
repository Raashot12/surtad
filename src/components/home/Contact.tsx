"use client";

import { useRef } from "react";
import { IconMapPin, IconMessageCircle, IconPhone } from "@tabler/icons-react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { contacts } from "@/lib/content";
import ButtonLink from "@/components/ui/ButtonLink";

const icons = { chat: IconMessageCircle, phone: IconPhone, pin: IconMapPin };

/** The close: the card settles into place as it arrives, then holds still. */
export default function Contact() {
  const card = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        gsap.fromTo(
          card.current,
          { scale: 0.95, y: 48, borderRadius: 48 },
          {
            scale: 1,
            y: 0,
            borderRadius: 28,
            ease: "power2.out",
            scrollTrigger: { trigger: card.current, start: "top 95%", end: "top 45%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: card },
  );

  return (
    <section aria-labelledby="contact-title" className="section-y">
      <div
        ref={card}
        className="mx-auto flex max-w-[1280px] flex-col gap-10 rounded-panel border border-line bg-white p-[clamp(32px,5vw,72px)] will-change-transform"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-3">
            <h2 id="contact-title" className="text-closer font-normal">
              Tell us what you&apos;re building
            </h2>
            <p className="text-base leading-6 text-ink-soft">
              Send rough sizes or a photo of the space. We&apos;ll book a visit to measure and send a written quote.
            </p>
          </div>
          <ButtonLink href="/quote" className="max-sm:w-full">
            Request a quote
          </ButtonLink>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {contacts.map((c) => {
            const Icon = icons[c.kind];
            return (
              <a
                key={c.title}
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="tile flex flex-col gap-4 rounded-card bg-canvas p-6 text-ink no-underline"
              >
                <span aria-hidden className="inline-flex size-11 items-center justify-center rounded-full bg-white">
                  <Icon size={20} stroke={2} />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[17px] leading-6 font-semibold">{c.title}</span>
                  <span className="text-sm leading-5 text-ink-soft">{c.text}</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
