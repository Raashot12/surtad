"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import { IconX } from "@tabler/icons-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { waLink, type Project } from "@/lib/content";
import { useAppDispatch } from "@/store/hooks";
import { closeProject } from "@/store/slices/uiSlice";
import PhotoFrame from "@/components/ui/PhotoFrame";
import TradeTag from "@/components/ui/TradeTag";
import ButtonLink, { buttonClass } from "@/components/ui/ButtonLink";

interface Props {
  project: Project;
  returnFocus: RefObject<HTMLElement | null>;
}

export default function ProjectDrawer({ project, returnFocus }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const dispatch = useAppDispatch();

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      tl.current = gsap
        .timeline({ defaults: { ease: "expo.out", duration: reduced ? 0 : 0.5 } })
        .fromTo("[data-scrim]", { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0 : 0.25 }, 0)
        .fromTo("[data-panel]", { xPercent: 100 }, { xPercent: 0 }, 0)
        .fromTo("[data-panel-body] > *", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.05 }, reduced ? 0 : 0.15);
    },
    { scope: root },
  );

  const close = useCallback(() => {
    const done = () => {
      dispatch(closeProject());
      returnFocus.current?.focus();
    };
    if (tl.current) tl.current.eventCallback("onReverseComplete", done).timeScale(1.8).reverse();
    else done();
  }, [dispatch, returnFocus]);

  useEffect(() => {
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const specs = project.example
    ? [
        { k: "What it shows", v: project.scope },
        { k: "Materials", v: project.materials },
        { k: "About this image", v: "An example of this kind of work, not a finished SURTAD job. Ask us for photos of similar jobs." },
      ]
    : [
        { k: "What we made", v: project.scope },
        { k: "Materials", v: project.materials },
        { k: "Location", v: "[Area]" },
        { k: "Time on site", v: "[Duration]" },
        { k: "Year", v: "[Year]" },
      ];

  return (
    <div ref={root} className="fixed inset-0 z-[60] flex justify-end">
      <button
        type="button"
        aria-label="Close project"
        tabIndex={-1}
        onClick={close}
        data-scrim
        className="absolute inset-0 cursor-pointer border-0 bg-black/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        data-panel
        data-lenis-prevent
        className="relative flex h-full w-[min(560px,100%)] flex-col overflow-y-auto overscroll-contain bg-white shadow-float"
      >
        <div className="flex justify-end px-4 pt-4">
          <button ref={closeBtn} type="button" aria-label="Close" onClick={close} className="btn size-11 bg-tint text-ink">
            <IconX size={20} stroke={2} aria-hidden />
          </button>
        </div>
        <div data-panel-body className="flex flex-col gap-6 px-8 pt-2 pb-10 max-sm:px-5">
          <PhotoFrame photo={project} trade={project.trades[0]} sizes="(max-width: 560px) 100vw, 500px" priority />
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.trades.map((t) => (
                <TradeTag key={t} trade={t} />
              ))}
            </div>
            <h2 id="drawer-title" className="text-[29px] leading-[1.2] font-normal">
              {project.title}
            </h2>
          </div>
          <dl className="flex flex-col border-t border-line">
            {specs.map((s) => (
              <div key={s.k} className="grid grid-cols-[130px_minmax(0,1fr)] gap-4 border-b border-line py-3.5 text-sm leading-5">
                <dt className="text-ink-soft">{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-3">
            <Link href="/quote" onClick={() => dispatch(closeProject())} className={buttonClass("dark")}>
              Request a quote for something similar
            </Link>
            <ButtonLink
              href={waLink(`Hello SURTAD, I saw your "${project.title}" project and would like something similar.`)}
              tone="soft"
              className="px-[22px]"
            >
              Ask about this project on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
