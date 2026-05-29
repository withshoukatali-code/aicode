import { Clock, Sparkles } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-[#0A1229] text-primary border-y border-primary/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-10 flex items-center justify-between gap-4 text-[12px] md:text-[13px]">
        <span className="inline-flex items-center gap-2 font-bold uppercase tracking-wider truncate">
          <Sparkles className="size-3.5 shrink-0 animate-pulse" />
          <span className="truncate">Shaping Young Minds into Tomorrow&apos;s Inventors</span>
          <Sparkles className="size-3.5 shrink-0 animate-pulse hidden sm:inline" />
        </span>
        <span className="hidden md:inline-flex items-center gap-1.5 shrink-0 font-medium text-primary/80">
          <Clock className="size-3.5" />
          Mon – Sat · 9 AM – 8 PM
        </span>
      </div>
    </div>
  );
}
