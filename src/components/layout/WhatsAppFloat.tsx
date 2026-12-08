import { IconMessageCircle } from "@tabler/icons-react";
import { waLink } from "@/lib/content";

/** Floating WhatsApp pill that rides the bottom-right corner of the home page. */
export default function WhatsAppFloat() {
  return (
    <div className="pointer-events-none sticky bottom-0 z-40 flex h-0 justify-end px-5">
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with SURTAD on WhatsApp"
        className="btn btn-dark pointer-events-auto h-14 -translate-y-[calc(100%+20px)] gap-2.5 bg-charcoal pr-[22px] pl-[18px] text-[15px] text-white shadow-float ring-1 ring-white/15"
      >
        <IconMessageCircle size={22} stroke={2} aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}
