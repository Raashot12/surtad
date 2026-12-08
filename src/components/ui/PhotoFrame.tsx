import Image from "next/image";
import type { Photo, Trade } from "@/lib/content";

interface Props {
  photo: Photo;
  trade: Trade;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** 4:3 photo on the trade's tinted ground, with the design's "Example image" badge. */
export default function PhotoFrame({ photo, trade, sizes, priority, className = "" }: Props) {
  return (
    <span
      className={`relative block aspect-[4/3] w-full overflow-hidden rounded-card ${
        trade === "furniture" ? "bg-photo-wood" : "bg-photo-metal"
      } ${className}`}
    >
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {photo.example && <ExampleBadge className="top-3 left-3" />}
    </span>
  );
}

export function ExampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`absolute z-[1] inline-flex h-6 items-center rounded-full bg-white/[0.92] px-2.5 text-xs leading-5 font-medium text-ink ${className}`}
    >
      Example image
    </span>
  );
}
