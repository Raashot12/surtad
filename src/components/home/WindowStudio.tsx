"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { finishes, glasses, waLink, windowTypes, type Finish, type Glass, type WindowType } from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setFinish, setGlass, setType, toggleNet } from "@/store/slices/studioSlice";
import Segmented from "@/components/ui/Segmented";
import ButtonLink, { buttonClass } from "@/components/ui/ButtonLink";
import WindowPreview from "./WindowPreview";

const typeOptions = (Object.keys(windowTypes) as WindowType[]).map((k) => ({ value: k, label: windowTypes[k] }));
const glassOptions = (Object.keys(glasses) as Glass[]).map((k) => ({ value: k, label: glasses[k].label }));

/**
 * The page's peak. On desktop the section pins while the window opens under the
 * visitor's scroll, then the controls are theirs. On phones it opens as it
 * passes through the viewport, without pinning. Reduced motion: shown closed.
 */
export default function WindowStudio() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { type, finish, glass, net } = useAppSelector((s) => s.studio);
  const dispatch = useAppDispatch();

  const fin = finishes[finish];
  const summary = `${fin.label} ${windowTypes[type].toLowerCase()} window, ${glasses[glass].label.toLowerCase()} glass${
    net ? ", with insect net." : ", no net."
  }`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION.desktop, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              // a section taller than the screen pins by its bottom, so the window stays in view
              start: () => (root.current!.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
              end: "+=110%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
            defaults: { ease: "none" },
          })
          .fromTo(stage.current, { "--open": 0 }, { "--open": 1, duration: 0.75, ease: "power1.inOut" }, 0.1)
          .fromTo("[data-studio-light]", { xPercent: -120, autoAlpha: 1 }, { xPercent: 120, autoAlpha: 1, duration: 0.6 }, 0.2)
          .to({}, { duration: 0.15 }); // a beat of stillness at full open before release
      });

      mm.add(MOTION.mobile, () => {
        gsap.fromTo(
          stage.current,
          { "--open": 0 },
          {
            "--open": 1,
            ease: "power1.inOut",
            scrollTrigger: { trigger: stage.current, start: "top 75%", end: "bottom 45%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="studio"
      aria-labelledby="studio-title"
      className="on-dark section-y bg-charcoal text-white lg:flex lg:min-h-svh lg:items-center"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-12">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-7">
          <div className="flex flex-col gap-3">
            <h2 id="studio-title" className="text-section font-normal">
              Window studio
            </h2>
            <p className="max-w-[520px] text-base leading-6 text-mute">
              Pick a window type, frame colour and glass to see how it could look. Send it to us and we&apos;ll quote for your exact
              sizes.
            </p>
          </div>

          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="mb-2.5 p-0 text-sm leading-5 font-medium">Window type</legend>
            <Segmented dark options={typeOptions} value={type} onChange={(v) => dispatch(setType(v))} />
          </fieldset>

          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="mb-2.5 p-0 text-sm leading-5 font-medium">
              Frame colour: <span className="font-normal text-mute">{fin.label}</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {(Object.keys(finishes) as Finish[]).map((k) => {
                const on = k === finish;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-label={finishes[k].label}
                    aria-pressed={on}
                    onClick={() => dispatch(setFinish(k))}
                    className="size-11 cursor-pointer rounded-full border border-white/25 transition-transform duration-[125ms] hover:scale-[1.06]"
                    style={{
                      background: finishes[k].frame,
                      boxShadow: on ? "0 0 0 3px #1b1b1b, 0 0 0 5px #f1f1f1" : "none",
                    }}
                  />
                );
              })}
            </div>
          </fieldset>

          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="mb-2.5 p-0 text-sm leading-5 font-medium">Glass</legend>
            <Segmented dark options={glassOptions} value={glass} onChange={(v) => dispatch(setGlass(v))} />
          </fieldset>

          <button
            type="button"
            role="switch"
            aria-checked={net}
            onClick={() => dispatch(toggleNet())}
            className="btn btn-dark min-h-11 gap-3 self-start bg-transparent pr-4 pl-2 text-sm leading-5 text-white"
          >
            <span className={`relative inline-block h-6 w-10 rounded-full transition-colors ${net ? "bg-canvas" : "bg-[#525252]"}`}>
              <span
                className={`absolute top-[3px] size-[18px] rounded-full transition-[left] duration-[125ms] ${
                  net ? "left-[19px] bg-charcoal" : "left-[3px] bg-canvas"
                }`}
              />
            </span>
            Insect net
          </button>

          <div className="flex flex-col gap-4 border-t border-tint-inverse pt-6">
            <p className="text-[17px] leading-[26px]" aria-live="polite">
              {summary}
            </p>
            <div className="flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
              <Link href="/quote" className={buttonClass("light")}>
                Request a quote for this window
              </Link>
              <ButtonLink href={waLink(`Hello SURTAD, I would like a quote for: ${summary}`)} tone="glass" className="px-[22px]">
                Send on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>

        <div
          ref={stage}
          className="relative flex min-h-[520px] min-w-0 flex-[1.2_1_420px] items-center justify-center overflow-hidden rounded-panel bg-stage px-[clamp(24px,4vw,64px)] py-[clamp(32px,5vw,72px)] [--open:0] max-sm:min-h-[400px]"
        >
          {/* a soft band of daylight that crosses the stage as the window opens */}
          <span
            aria-hidden
            data-studio-light
            className="pointer-events-none absolute inset-y-0 left-0 w-full opacity-0 bg-[linear-gradient(100deg,transparent_30%,rgb(255_255_255/0.35)_50%,transparent_70%)]"
          />
          <WindowPreview type={type} finish={finish} glass={glass} net={net} label={summary} />
        </div>
      </div>
    </section>
  );
}
