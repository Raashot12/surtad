import Image from "next/image";
import Link from "next/link";
import { IconMessageCircle } from "@tabler/icons-react";
import { EMAIL_HREF, PHONE_HREF, waLink } from "@/lib/content";
import { buttonClass } from "@/components/ui/ButtonLink";

const furniture = ["Kitchen cabinets", "Wardrobes", "Living and bedroom", "Office furniture", "Dining sets"];
const aluminium = ["Windows", "Doors", "Office partitions", "Handrails and shower glass", "ACP cladding"];

const linkCls = "link text-sm leading-5 text-mute";

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-charcoal px-6 pt-[72px] pb-8 text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14">
        <div className="flex flex-wrap gap-x-10 gap-y-12">
          <div className="flex max-w-[420px] flex-[2_1_300px] flex-col gap-5">
            <Image src="/brand/surtad-logo-horizontal-reversed.svg" alt="SURTAD Furniture & Interiors" width={184} height={52} />
            <p className="text-base leading-6 text-mute">
              Furniture and aluminium fabrication, measured, made and installed by one team.
            </p>
            <a href={waLink()} target="_blank" rel="noopener" className={buttonClass("glass", "sm", "self-start px-[18px]")}>
              <IconMessageCircle size={18} stroke={2} aria-hidden />
              Chat on WhatsApp
            </a>
          </div>

          <FooterNav title="Furniture" items={furniture} />
          <FooterNav title="Aluminium and glass" items={aluminium} />

          <div className="flex flex-[1_1_200px] flex-col gap-3">
            <h2 className="mb-1 text-sm leading-5 font-semibold">Visit or call</h2>
            <p className="text-sm leading-5 text-mute">[Workshop address], Lagos</p>
            <p className="text-sm leading-5 text-mute">[Opening hours]</p>
            <a href={PHONE_HREF} className={linkCls}>[Phone number]</a>
            <a href={EMAIL_HREF} className={linkCls}>[Email address]</a>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-tint-inverse pt-6">
          <p className="text-xs leading-5 text-mute">© 2026 SURTAD Multi Tech Services.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterNav({ title, items }: { title: string; items: string[] }) {
  return (
    <nav aria-label={title} className="flex flex-[1_1_160px] flex-col gap-3">
      <h2 className="mb-1 text-sm leading-5 font-semibold">{title}</h2>
      {items.map((i) => (
        <Link key={i} href="/#services" className={linkCls}>
          {i}
        </Link>
      ))}
    </nav>
  );
}
