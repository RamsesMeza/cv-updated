import type { PoweredByBadgeProps } from "./types";

const PoweredByBadge = ({ text }: PoweredByBadgeProps) => {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[#f5d84b]/20 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.36em] text-[#f5d84b] shadow-[0_0_30px_rgba(245,216,75,0.08)] backdrop-blur-sm">
      <span className="h-2 w-2 rounded-full bg-[#f5d84b] shadow-[0_0_18px_rgba(245,216,75,0.75)]" />
      <span>{text}</span>
    </div>
  );
};

export default PoweredByBadge;
