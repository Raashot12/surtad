"use client";

import type { ReactNode } from "react";

interface Props {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
  /** resting background when not pressed: wood and metal tints in the quote form */
  rest?: "white" | "wood" | "metal";
}

const restBg = { white: "bg-white", wood: "bg-wood-soft", metal: "bg-metal-soft" };

/** Outlined filter chip; pressed turns charcoal. */
export default function Chip({ pressed, onClick, children, rest = "white" }: Props) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`btn h-10 border px-4 text-sm leading-5 ${
        pressed ? "btn-dark border-charcoal bg-charcoal text-white" : `border-line-strong ${restBg[rest]} text-ink`
      }`}
    >
      {children}
    </button>
  );
}
