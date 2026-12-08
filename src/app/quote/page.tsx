import type { Metadata } from "next";
import { IconMessageCircle } from "@tabler/icons-react";
import QuoteForm from "@/components/quote/QuoteForm";
import ButtonLink from "@/components/ui/ButtonLink";
import { PHONE_HREF, quoteNextSteps, waLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request a quote",
  description: "Two short steps. SURTAD replies on WhatsApp, books a visit to measure, then sends a written, itemised quote.",
};

export default function QuotePage() {
  return (
    <main className="px-6 pt-[clamp(48px,6vw,88px)] pb-[clamp(64px,7vw,112px)]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10">
        <div data-reveal className="flex max-w-[760px] flex-col gap-4">
          <h1 className="text-page font-normal">Request a quote</h1>
          <p className="text-[17px] leading-7 text-ink-soft">
            Two short steps. We&apos;ll reply on WhatsApp within [reply time], book a visit to measure, then send a written, itemised
            quote.
          </p>
        </div>

        <div className="flex flex-wrap items-start gap-6">
          <QuoteForm />

          <aside aria-label="Other ways to reach us" className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
            <div data-reveal className="on-dark flex flex-col gap-4 rounded-card bg-charcoal p-7 text-white">
              <h2 className="text-xl leading-7 font-semibold">Prefer to talk?</h2>
              <p className="text-sm leading-5 text-mute">Send photos and rough sizes on WhatsApp, or call during [opening hours].</p>
              <ButtonLink href={waLink()} tone="light">
                <IconMessageCircle size={18} stroke={2} aria-hidden />
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href={PHONE_HREF} tone="glass">
                Call [phone number]
              </ButtonLink>
            </div>

            <div data-reveal className="flex flex-col gap-4 rounded-card border border-line bg-white p-7">
              <h2 className="text-xl leading-7 font-semibold">What happens next</h2>
              <ol className="flex flex-col gap-4">
                {quoteNextSteps.map((n, i) => (
                  <li key={n.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
                    <span aria-hidden className="inline-flex size-7 items-center justify-center rounded-full bg-tint text-sm font-semibold">
                      {i + 1}
                    </span>
                    <span className="flex flex-col gap-0.5 text-sm leading-5">
                      <span className="font-semibold">{n.title}</span>
                      <span className="text-ink-soft">{n.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div data-reveal className="flex flex-col gap-2 rounded-card border border-line bg-white p-7">
              <h2 className="text-xl leading-7 font-semibold">Visit the workshop</h2>
              <p className="text-sm leading-5 text-ink-soft">
                [Workshop address]
                <br />
                [Opening hours]
              </p>
              <div className="mt-2 flex aspect-video items-end rounded-[10px] bg-metal px-3.5 py-3">
                <span className="text-xs leading-5 text-ink-soft">[Map: add your Google Maps pin]</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
