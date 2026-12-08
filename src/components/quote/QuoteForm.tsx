"use client";

import { useRef, useState } from "react";
import { IconCheck, IconPhoto } from "@tabler/icons-react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import {
  quoteAluminium,
  quoteBudgets,
  quoteFurniture,
  quoteWhen,
  replyPrefs,
  waLink,
  type QuoteWhen,
  type ReplyPref,
} from "@/lib/content";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  back,
  next,
  phoneDigits,
  restart,
  send,
  setField,
  setPref,
  setWhen,
  setWho,
  toggleBudget,
  toggleService,
  toggleVisit,
} from "@/store/slices/quoteSlice";
import Chip from "@/components/ui/Chip";
import Segmented from "@/components/ui/Segmented";
import ButtonLink, { buttonClass } from "@/components/ui/ButtonLink";

const labelCls = "text-sm leading-5 font-medium";
const helpCls = "text-xs leading-5 text-ink-soft";
const errorCls = "text-sm leading-5 text-danger";
const fieldCls = (err: boolean) =>
  `h-12 rounded-field border bg-white px-3.5 text-base text-ink ${
    err ? "border-danger-line shadow-[0_0_0_1px_var(--color-danger-line)]" : "border-field"
  }`;

export default function QuoteForm() {
  const root = useRef<HTMLDivElement>(null);
  const q = useAppSelector((s) => s.quote);
  const dispatch = useAppDispatch();
  const [photoCount, setPhotoCount] = useState(0);

  const svcErr = q.tried1 && q.services.length === 0;
  const areaErr = q.tried1 && !q.area.trim();
  const nameErr = q.tried2 && !q.name.trim();
  const phoneErr = q.tried2 && phoneDigits(q.phone) < 10;

  // Each step slides in when it appears.
  useGSAP(
    () => {
      if (!window.matchMedia(MOTION.ok).matches) return;
      gsap.fromTo("[data-step] > *", { autoAlpha: 0, x: 18 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: "power3.out", stagger: 0.04 });
    },
    { dependencies: [q.step], scope: root },
  );

  const summaryRows = [
    { k: "For", v: q.who === "home" ? "Home" : "Business or organisation" },
    { k: "What you need", v: q.services.join(", ") || "Not chosen" },
    { k: "Where", v: q.area || "Not given" },
    { k: "When", v: quoteWhen[q.when] },
    { k: "Budget", v: q.budget || "Not given" },
    { k: "Site visit", v: q.visit ? "Yes, please book one" : "Not needed" },
  ];
  const waSummary = waLink(
    "Hello SURTAD, I just sent a quote request. " + summaryRows.map((r) => `${r.k}: ${r.v}`).join(". ") + ".",
  );

  return (
    <div ref={root} className="min-w-0 flex-[2_1_560px] rounded-panel border border-line bg-white p-[clamp(24px,3vw,48px)]">
      {q.step < 3 ? (
        <form
          noValidate
          className="flex flex-col gap-8"
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(q.step === 1 ? next() : send());
          }}
        >
          <div className="flex flex-col gap-2.5">
            <p className="text-sm leading-5 font-medium">
              {q.step === 1 ? "Step 1 of 2: your project" : "Step 2 of 2: details and contact"}
            </p>
            <div aria-hidden className="h-1 overflow-hidden rounded-full bg-tint">
              <div className={`h-full rounded-full bg-charcoal transition-[width] duration-[225ms] ${q.step === 1 ? "w-1/2" : "w-full"}`} />
            </div>
          </div>

          {q.step === 1 && (
            <div data-step className="flex flex-col gap-7">
              <div className="flex flex-col gap-2.5">
                <span id="who-label" className={labelCls}>
                  Who is this for?
                </span>
                <Segmented
                  labelledBy="who-label"
                  options={[
                    { value: "home", label: "My home" },
                    { value: "org", label: "A business or organisation" },
                  ]}
                  value={q.who}
                  onChange={(v) => dispatch(setWho(v))}
                />
              </div>

              <div role="group" aria-labelledby="svc-label" aria-describedby="svc-help" className="flex flex-col gap-2.5">
                <span id="svc-label" className={labelCls}>
                  What do you need?
                </span>
                <span id="svc-help" className={helpCls}>
                  Pick as many as apply.
                </span>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-2">
                    {quoteFurniture.map((l) => (
                      <Chip key={l} rest="wood" pressed={q.services.includes(l)} onClick={() => dispatch(toggleService(l))}>
                        {l}
                      </Chip>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quoteAluminium.map((l) => (
                      <Chip
                        key={l}
                        rest={l === "Something else" ? "white" : "metal"}
                        pressed={q.services.includes(l)}
                        onClick={() => dispatch(toggleService(l))}
                      >
                        {l}
                      </Chip>
                    ))}
                  </div>
                </div>
                {svcErr && (
                  <p role="alert" className={errorCls}>
                    Choose at least one thing you need.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="q-area" className={labelCls}>
                    Where is the job?
                  </label>
                  <input
                    id="q-area"
                    type="text"
                    value={q.area}
                    onChange={(e) => dispatch(setField({ field: "area", value: e.target.value }))}
                    aria-describedby="q-area-help"
                    aria-invalid={areaErr}
                    className={fieldCls(areaErr)}
                  />
                  <span id="q-area-help" className={helpCls}>
                    Area and city, for example Lekki, Lagos.
                  </span>
                  {areaErr && (
                    <span role="alert" className={errorCls}>
                      Tell us the area so we can plan the site visit.
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="q-when" className={labelCls}>
                    When do you need it?
                  </label>
                  <select
                    id="q-when"
                    value={q.when}
                    onChange={(e) => dispatch(setWhen(e.target.value as QuoteWhen))}
                    className={fieldCls(false)}
                  >
                    {(Object.keys(quoteWhen) as QuoteWhen[]).map((k) => (
                      <option key={k} value={k}>
                        {quoteWhen[k]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 max-sm:flex-col max-sm:items-stretch">
                <button type="submit" className={buttonClass("dark", "md", "px-7")}>
                  Continue
                </button>
              </div>
            </div>
          )}

          {q.step === 2 && (
            <div data-step className="flex flex-col gap-7">
              <div role="group" aria-labelledby="budget-label" className="flex flex-col gap-2.5">
                <span id="budget-label" className={labelCls}>
                  Rough budget <span className="font-normal text-ink-soft">(optional)</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {quoteBudgets.map((l) => (
                    <Chip key={l} pressed={q.budget === l} onClick={() => dispatch(toggleBudget(l))}>
                      {l}
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="q-details" className={labelCls}>
                  Sizes, photos or anything else <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <textarea
                  id="q-details"
                  rows={4}
                  value={q.details}
                  onChange={(e) => dispatch(setField({ field: "details", value: e.target.value }))}
                  className="resize-y rounded-field border border-field bg-white px-3.5 py-3 text-base leading-6 text-ink"
                />
                <label className="btn relative min-h-11 self-start bg-tint px-4 text-sm text-ink focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-charcoal">
                  <IconPhoto size={18} stroke={2} aria-hidden />
                  {photoCount > 0 ? `${photoCount} photo${photoCount > 1 ? "s" : ""} added` : "Add photos"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setPhotoCount(e.target.files?.length ?? 0)}
                    className="absolute size-px opacity-0"
                  />
                </label>
              </div>

              <button
                type="button"
                role="checkbox"
                aria-checked={q.visit}
                onClick={() => dispatch(toggleVisit())}
                className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start border-0 bg-transparent p-0 text-left text-base leading-6 text-ink"
              >
                <span
                  className={`inline-flex size-6 shrink-0 items-center justify-center rounded-md border ${
                    q.visit ? "border-charcoal bg-charcoal" : "border-field bg-white"
                  }`}
                >
                  {q.visit && <IconCheck size={14} stroke={3} className="text-white" aria-hidden />}
                </span>
                Book a site visit to measure
              </button>

              <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 border-t border-line pt-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="q-name" className={labelCls}>
                    Your name
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    autoComplete="name"
                    value={q.name}
                    aria-invalid={nameErr}
                    onChange={(e) => dispatch(setField({ field: "name", value: e.target.value }))}
                    className={fieldCls(nameErr)}
                  />
                  {nameErr && (
                    <span role="alert" className={errorCls}>
                      Add your name so we know who to ask for.
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="q-phone" className={labelCls}>
                    Phone or WhatsApp number
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    autoComplete="tel"
                    value={q.phone}
                    aria-invalid={phoneErr}
                    onChange={(e) => dispatch(setField({ field: "phone", value: e.target.value }))}
                    className={fieldCls(phoneErr)}
                  />
                  {phoneErr && (
                    <span role="alert" className={errorCls}>
                      Add a number we can reply to, for example 0803 123 4567.
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="q-email" className={labelCls}>
                    Email <span className="font-normal text-ink-soft">(optional)</span>
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    autoComplete="email"
                    value={q.email}
                    onChange={(e) => dispatch(setField({ field: "email", value: e.target.value }))}
                    className={fieldCls(false)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span id="pref-label" className={labelCls}>
                    Best way to reply
                  </span>
                  <Segmented
                    labelledBy="pref-label"
                    options={(Object.keys(replyPrefs) as ReplyPref[]).map((k) => ({ value: k, label: replyPrefs[k] }))}
                    value={q.pref}
                    onChange={(v) => dispatch(setPref(v))}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 max-sm:flex-col max-sm:items-stretch">
                <button type="submit" className={buttonClass("dark", "md", "px-7")}>
                  Send request
                </button>
                <button type="button" onClick={() => dispatch(back())} className={buttonClass("soft", "md", "px-[22px]")}>
                  Back
                </button>
              </div>
            </div>
          )}
        </form>
      ) : (
        <div role="status" data-step className="flex flex-col gap-6">
          <span aria-hidden className="inline-flex size-[52px] items-center justify-center rounded-full bg-success-bg text-success-ink">
            <IconCheck size={26} stroke={2.5} />
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="text-[35px] leading-[1.15] font-normal">Request sent</h2>
            <p className="text-base leading-6 text-ink-soft">
              Thanks, {q.name.trim().split(" ")[0] || "there"}. We&apos;ll reply by {replyPrefs[q.pref]} within [reply time] to book
              your visit.
            </p>
          </div>
          <dl className="flex flex-col border-t border-line">
            {summaryRows.map((r) => (
              <div key={r.k} className="grid grid-cols-[150px_minmax(0,1fr)] gap-4 border-b border-line py-3.5 text-sm leading-5 max-sm:grid-cols-[110px_minmax(0,1fr)]">
                <dt className="text-ink-soft">{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
            <ButtonLink href={waSummary}>Send it on WhatsApp too</ButtonLink>
            <button
              type="button"
              onClick={() => {
                setPhotoCount(0);
                dispatch(restart());
              }}
              className={buttonClass("soft", "md", "px-[22px]")}
            >
              Start a new request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
