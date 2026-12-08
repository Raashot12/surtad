import { clients, facts } from "@/lib/content";

export default function Team() {
  return (
    <section aria-labelledby="team-title" className="section-y">
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12">
        <div data-reveal className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <h2 id="team-title" className="max-w-[560px] text-section font-normal">
            One team for the furniture and the frames
          </h2>
          <p className="max-w-[560px] text-base leading-6 text-ink-soft">
            Most building and renovation jobs need a carpenter and an aluminium fabricator, and the two rarely talk. We measure
            your windows, doors and built-in furniture on the same visit, so the wardrobe fits the wall and the kitchen meets the
            window. You get one quote, one schedule and one WhatsApp thread.
          </p>
          <div className="flex flex-col gap-3 pt-3">
            <h3 className="text-sm leading-5 font-semibold">Who we work for</h3>
            <ul className="flex flex-wrap gap-2">
              {clients.map((c) => (
                <li key={c} className="inline-flex h-8 items-center rounded-full border border-line bg-white px-3.5 text-sm leading-5">
                  {c}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-5 text-ink-soft">Areas we cover: [list your areas, for example Lekki, Ikoyi, Ikeja, Ajah].</p>
          </div>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-x-6 gap-y-5 border-t border-line pt-6">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col gap-1">
                <dt className="text-xs leading-5 text-ink-soft">{f.k}</dt>
                <dd className="text-xl leading-7 font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure
          data-reveal
          className="m-0 flex min-w-0 flex-[1_1_420px] flex-col justify-between gap-8 rounded-panel border border-line bg-white p-[clamp(28px,3vw,48px)]"
        >
          <blockquote className="text-quote font-normal">
            “[A short quote from a real client about a finished job: what you made, and how it went.]”
          </blockquote>
          <figcaption className="flex items-center gap-3">
            <span aria-hidden className="inline-flex size-11 items-center justify-center rounded-full bg-tint text-sm font-semibold text-ink-soft">
              CN
            </span>
            <span className="flex flex-col text-sm leading-5">
              <span className="font-semibold">[Client name]</span>
              <span className="text-ink-soft">[Project and area]</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
