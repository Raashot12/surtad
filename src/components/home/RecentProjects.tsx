"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { projects, recentProjectIds, TRADE_LABEL, type Trade } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setProjectFilter } from "@/store/slices/homeSlice";
import Chip from "@/components/ui/Chip";
import PhotoFrame from "@/components/ui/PhotoFrame";
import TradeTag from "@/components/ui/TradeTag";

const recent = recentProjectIds.map((id) => projects.find((p) => p.id === id)!);
const filters: { key: Trade | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "furniture", label: TRADE_LABEL.furniture },
  { key: "aluminium", label: TRADE_LABEL.aluminium },
];

export default function RecentProjects() {
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const filter = useAppSelector((s) => s.home.projectFilter);
  const dispatch = useAppDispatch();
  const list = recent.filter((p) => filter === "all" || p.trades.includes(filter));

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      if (!window.matchMedia(MOTION.ok).matches) return;
      gsap.fromTo(grid.current!.children, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.04 });
    },
    { dependencies: [filter], scope: grid },
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="projects-title" className="text-section font-normal">
            Recent projects
          </h2>
          <Link href="/projects" className="text-base leading-6 font-medium text-ink underline underline-offset-4">
            See all projects
          </Link>
        </div>
        <div data-reveal role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <Chip key={f.key} pressed={filter === f.key} onClick={() => dispatch(setProjectFilter(f.key))}>
              {f.label}
            </Chip>
          ))}
        </div>
        <div ref={grid} className="rail grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-x-6 gap-y-8">
          {list.map((p) => (
            <Link key={p.id} href="/projects" data-reveal className="tile flex flex-col gap-3.5 rounded-card pb-2 text-ink no-underline">
              <PhotoFrame photo={p} trade={p.trades[0]} sizes="(max-width: 640px) 82vw, (max-width: 1100px) 50vw, 420px" />
              <span className="flex flex-wrap gap-1.5">
                {p.trades.map((t) => (
                  <TradeTag key={t} trade={t} />
                ))}
              </span>
              <span className="text-xl leading-7 font-semibold">{p.title}</span>
              <span className="text-sm leading-5 text-ink-soft">{p.meta}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
