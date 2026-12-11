import { Gift, Snowflake } from "lucide-react";

type ChristmasBadgeProps = {
  compact?: boolean;
  className?: string;
};

export default function ChristmasBadge({
  compact = false,
  className = "",
}: ChristmasBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-flex items-center gap-1 rounded-full border border-white bg-[#B42318] font-bold uppercase tracking-[0.12em] text-white shadow-md ring-2 ring-[#FFE8E8] ${
        compact ? "h-6 w-6 justify-center p-0" : "px-2 py-1 text-[9px]"
      } ${className}`}
    >
      <Gift size={compact ? 12 : 11} strokeWidth={2.5} />
      {!compact && <span>Christmas</span>}
    </span>
  );
}

export function ChristmasCelebrationMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B42318] text-white shadow-md ring-4 ring-[#FFE8E8]"
    >
      <span className="relative">
        <Gift size={20} strokeWidth={2.2} />
        <Snowflake
          size={10}
          strokeWidth={2.5}
          className="absolute -right-2 -top-2 text-[#FFE9A8]"
        />
      </span>
    </span>
  );
}
