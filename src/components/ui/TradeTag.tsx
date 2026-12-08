import { TRADE_LABEL, type Trade } from "@/lib/content";

/** Wood-toned tag for furniture, metal-toned for aluminium and glass. */
export default function TradeTag({ trade }: { trade: Trade }) {
  const tone = trade === "furniture" ? "bg-wood text-wood-ink" : "bg-metal text-charcoal";
  return (
    <span className={`inline-flex h-6 items-center self-start rounded-full px-2.5 text-xs leading-5 font-medium ${tone}`}>
      {TRADE_LABEL[trade]}
    </span>
  );
}
