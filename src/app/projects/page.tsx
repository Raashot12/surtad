import type { Metadata } from "next";
import ProjectsBrowser from "@/components/projects/ProjectsBrowser";
import ButtonLink from "@/components/ui/ButtonLink";
import { waLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Furniture and aluminium jobs SURTAD has measured, built and installed, filtered by trade and type of space.",
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsBrowser />

      <section aria-labelledby="similar-title" className="px-6 pb-[clamp(64px,7vw,112px)]">
        <div
          data-reveal
          className="on-dark mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6 rounded-panel bg-charcoal p-[clamp(32px,4vw,56px)] text-white"
        >
          <div className="flex max-w-[620px] flex-col gap-2">
            <h2 id="similar-title" className="text-door leading-[1.2] font-normal">
              Planning something similar?
            </h2>
            <p className="text-base leading-6 text-mute">Send photos of your space and we&apos;ll suggest options, then measure and quote.</p>
          </div>
          <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col max-sm:items-stretch">
            <ButtonLink href="/quote" tone="light">
              Request a quote
            </ButtonLink>
            <ButtonLink href={waLink()} tone="glass" className="px-[22px]">
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
