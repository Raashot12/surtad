import type { CSSProperties } from "react";
import { finishes, glasses, type Finish, type Glass, type WindowType } from "@/lib/content";

interface Props {
  type: WindowType;
  finish: Finish;
  glass: Glass;
  net: boolean;
  label: string;
}

/**
 * A CSS-drawn aluminium window. How far it is open comes from the inherited
 * custom property --open (0 closed, 1 open), which the studio scrubs on scroll.
 * Sliding: the left pane travels over the right one. Casement: the sashes
 * swing out from their hinges. Projected: the top sash tilts out from the top.
 */
export default function WindowPreview({ type, finish, glass, net, label }: Props) {
  const fin = finishes[finish];
  const tint = glasses[glass].tint;

  const frame: CSSProperties = {
    aspectRatio: type === "projected" ? "4 / 5" : "5 / 4",
    padding: type === "sliding" ? "22px 16px" : "16px",
    background: fin.frame,
  };
  const pane: CSSProperties = { background: tint, borderColor: fin.frame };
  const handle: CSSProperties = { background: fin.handle };
  const bar: CSSProperties = { background: fin.frame };

  const paneCls =
    "relative min-h-0 min-w-0 flex-1 overflow-hidden border-[10px] border-solid shadow-[inset_0_0_0_1px_rgb(0_0_0/0.18)] transition-[background-color,border-color] duration-[225ms] backface-hidden";

  return (
    <div
      role="img"
      aria-label={label}
      className="relative w-full max-w-[520px] rounded-[4px] shadow-frame transition-[background-color] duration-[225ms]"
      style={frame}
    >
      {/* the view outside, seen once the window opens */}
      <div aria-hidden className="absolute overflow-hidden bg-[linear-gradient(180deg,#e9eef0_0%,#dfe7e3_55%,#b9c8ae_56%,#9fb391_100%)]" style={{ inset: frame.padding as string }}>
        <span className="absolute bottom-[38%] left-[8%] h-[30%] w-[34%] rounded-t-[999px] bg-[#8ea57f]/70" />
        <span className="absolute bottom-[36%] right-[10%] h-[44%] w-[22%] bg-[#f3efe7] shadow-[inset_0_-14px_0_#e4ddd1]" />
      </div>

      {type === "sliding" && (
        <div className="relative flex h-full">
          <div
            className={`${paneCls} z-[1] -mr-1.5`}
            style={{ ...pane, transform: "translateX(calc(var(--open, 0) * 94%))" }}
          >
            <Shine />
            <span className="absolute top-[42%] right-2 h-[16%] w-1.5 rounded-[3px]" style={handle} />
          </div>
          <div className={paneCls} style={pane}>
            <Shine />
            {net && <Net />}
            <span className="absolute top-[42%] left-2 h-[16%] w-1.5 rounded-[3px]" style={handle} />
          </div>
        </div>
      )}

      {type === "casement" && (
        <div className="relative flex h-full perspective-[900px]">
          <div
            className={`${paneCls} origin-left`}
            style={{ ...pane, transform: "rotateY(calc(var(--open, 0) * -58deg))" }}
          >
            <Shine />
            <span className="absolute top-[48%] right-2.5 h-1.5 w-[22px] rounded-[3px]" style={handle} />
          </div>
          <div className="relative w-2.5 shrink-0" style={bar} />
          <div
            className={`${paneCls} origin-right`}
            style={{ ...pane, transform: "rotateY(calc(var(--open, 0) * 58deg))" }}
          >
            <Shine />
            {net && <Net />}
            <span className="absolute top-[48%] left-2.5 h-1.5 w-[22px] rounded-[3px]" style={handle} />
          </div>
        </div>
      )}

      {type === "projected" && (
        <div className="relative flex h-full flex-col perspective-[900px]">
          <div
            className={`${paneCls} flex-[0_0_38%] origin-top`}
            style={{ ...pane, transform: "rotateX(calc(var(--open, 0) * 42deg))" }}
          >
            <Shine />
            {net && <Net />}
            <span className="absolute bottom-2.5 left-1/2 h-1.5 w-[18%] -translate-x-1/2 rounded-[3px]" style={handle} />
          </div>
          <div className="relative h-2.5 shrink-0" style={bar} />
          <div className={paneCls} style={pane}>
            <Shine />
          </div>
        </div>
      )}
    </div>
  );
}

function Shine() {
  return <span aria-hidden className="absolute -top-[30%] left-[18%] h-[160%] w-[22%] rotate-[24deg] bg-white/[0.16]" />;
}

function Net() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.2)_0_1px,transparent_1px_4px),repeating-linear-gradient(90deg,rgb(0_0_0/0.2)_0_1px,transparent_1px_4px)]"
    />
  );
}
