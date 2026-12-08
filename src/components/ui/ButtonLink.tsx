import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonTone = "dark" | "soft" | "light" | "glass" | "white";
export type ButtonSize = "sm" | "md" | "lg";

const tones: Record<ButtonTone, string> = {
  dark: "btn-dark bg-charcoal text-white",
  soft: "bg-tint text-ink",
  light: "bg-canvas text-[#111111]",
  glass: "btn-dark bg-tint-inverse text-white",
  white: "bg-white text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-5 text-sm leading-5",
  md: "h-12 px-6 text-base",
  lg: "h-[52px] px-6 text-base",
};

export function buttonClass(tone: ButtonTone = "dark", size: ButtonSize = "md", extra = "") {
  return `btn ${tones[tone]} ${sizes[size]} ${extra}`.trim();
}

interface Props extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  tone?: ButtonTone;
  size?: ButtonSize;
  children: ReactNode;
}

/** A link styled as the design's pill button. Internal routes go through next/link. */
export default function ButtonLink({ href, tone = "dark", size = "md", className = "", children, ...rest }: Props) {
  const cls = buttonClass(tone, size, className);
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};
    return (
      <a href={href} className={cls} {...newTab} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
