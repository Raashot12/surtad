"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION, ScrollTrigger } from "@/lib/gsap";
import { projects, spaceOptions, TRADE_LABEL, type Trade } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearFilters, setSpaceFilter, setTradeFilter } from "@/store/slices/projectsSlice";
import { openProject } from "@/store/slices/uiSlice";
import Chip from "@/components/ui/Chip";
import PhotoFrame from "@/components/ui/PhotoFrame";
import TradeTag from "@/components/ui/TradeTag";
import { buttonClass } from "@/components/ui/ButtonLink";
import ProjectDrawer from "./ProjectDrawer";

const tradeOptions: { key: Trade | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "furniture", label: TRADE_LABEL.furniture },
  { key: "aluminium", label: TRADE_LABEL.aluminium },
];

export default function ProjectsBrowser() {
  const grid = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const first = useRef(true);
  const { trade, space } = useAppSelector((s) => s.projects);
  const openId = useAppSelector((s) => s.ui.openProjectId);
  const dispatch = useAppDispatch();

  const list = projects.filter((p) => (trade === "all" || p.trades.includes(trade)) && (space === "all" || p.space === space));
  const selected = projects.find((p) => p.id === openId) ?? null;

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      ScrollTrigger.refresh();
      if (!grid.current || !window.matchMedia(MOTION.ok).matches) return;
      gsap.fromTo(grid.current.children, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.04 });
    },
    { dependencies: [trade, space] },
  );

  return (
    <>
      <section aria-labelledby="projects-title" className="px-6 pt-[clamp(48px,6vw,88px)] pb-10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
          <div data-reveal className="flex max-w-[760px] flex-col gap-4">
            <h1 id="projects-title" className="text-page font-normal">
              Projects
            </h1>
            <p className="text-[17px] leading-7 text-ink-soft">
              Furniture and aluminium jobs we&apos;ve measured, built and installed. Filter by trade or type of space, and open any
              project to see what went into it.
            </p>
          </div>

          <div data-reveal className="flex flex-wrap items-end justify-between gap-5 rounded-card border border-line bg-white p-5">
            <div className="flex flex-wrap gap-x-8 gap-y-5">
              <div role="group" aria-labelledby="trade-label" className="flex flex-col gap-2">
                <span id="trade-label" className="text-xs leading-5 font-medium text-ink-soft">
                  Trade
                </span>
                <div className="flex flex-wrap gap-2">
                  {tradeOptions.map((t) => (
                    <Chip key={t.key} pressed={trade === t.key} onClick={() => dispatch(setTradeFilter(t.key))}>
                      {t.label}
                    </Chip>
                  ))}
                </div>
              </div>
              <div role="group" aria-labelledby="space-label" className="flex flex-col gap-2">
                <span id="space-label" className="text-xs leading-5 font-medium text-ink-soft">
                  Space
                </span>
                <div className="flex flex-wrap gap-2">
                  {spaceOptions.map((t) => (
                    <Chip key={t.key} pressed={space === t.key} onClick={() => dispatch(setSpaceFilter(t.key))}>
                      {t.label}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
            <p role="status" className="text-sm leading-5 text-ink-soft">
              {list.length === 1 ? "Showing 1 project" : `Showing ${list.length} projects`}
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Project list" className="px-6 pb-[clamp(64px,7vw,112px)]">
        <div className="mx-auto max-w-[1280px]">
          {list.length > 0 ? (
            <div ref={grid} className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-6 gap-y-8">
              {list.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-reveal
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    dispatch(openProject(p.id));
                  }}
                  className="tile flex flex-col gap-3.5 rounded-card border-0 bg-transparent pb-2 text-left text-ink"
                >
                  <PhotoFrame photo={p} trade={p.trades[0]} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 420px" />
                  <span className="flex flex-wrap gap-1.5">
                    {p.trades.map((t) => (
                      <TradeTag key={t} trade={t} />
                    ))}
                  </span>
                  <span className="text-xl leading-7 font-semibold">{p.title}</span>
                  <span className="text-sm leading-5 text-ink-soft">{p.short}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-4 rounded-card border border-line bg-white p-12 max-sm:p-7">
              <h2 className="text-xl leading-7 font-semibold">No projects match both filters yet</h2>
              <p className="text-base leading-6 text-ink-soft">
                Try a different space, or show everything. If you need this kind of job, we can still quote it.
              </p>
              <button type="button" onClick={() => dispatch(clearFilters())} className={buttonClass("dark", "sm")}>
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {selected && <ProjectDrawer project={selected} returnFocus={opener} />}
    </>
  );
}
