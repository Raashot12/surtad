"use client";

interface Option<T extends string> {
  value: T;
  label: string;
}

interface Props<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  /** dark sections invert the track and the selected pill */
  dark?: boolean;
  label?: string;
  labelledBy?: string;
  className?: string;
}

/** The design's pill segmented control: a tinted track with the selected option raised. */
export default function Segmented<T extends string>({ options, value, onChange, dark, label, labelledBy, className = "" }: Props<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      aria-labelledby={labelledBy}
      className={`inline-flex flex-wrap gap-1 self-start rounded-[24px] p-1 ${dark ? "bg-tint-inverse" : "bg-tint"} ${className}`}
    >
      {options.map((o) => {
        const on = o.value === value;
        const tone = dark
          ? on
            ? "bg-canvas text-[#111111]"
            : "btn-dark bg-transparent text-white"
          : on
            ? "bg-white text-ink shadow-seg"
            : "bg-transparent text-ink";
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={`btn h-10 px-[18px] text-sm leading-5 ${tone}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
