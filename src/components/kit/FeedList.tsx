import { cn } from "@/lib/utils";
import type { Tone } from "./StatusBadge";

const dotTone: Record<Tone, string> = {
  info: "bg-info",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  neutral: "bg-muted-foreground",
};

export function FeedList({
  items,
}: {
  items: { time: string; message: string; label?: string; tone: Tone }[];
}) {
  return (
    <ol className="divide-y divide-border">
      {items.map((item, i) => (
        <li key={`${item.time}-${i}`} className="flex items-start gap-3 px-4 py-2.5">
          <span className="mt-1.5 font-mono text-[11px] text-muted-foreground">{item.time}</span>
          <span className={cn("mt-2 size-1.5 shrink-0 rounded-full", dotTone[item.tone])} />
          <div className="min-w-0">
            {item.label && (
              <p className="font-mono text-[11px] font-semibold text-foreground">{item.label}</p>
            )}
            <p className="text-xs leading-relaxed text-foreground/80">{item.message}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
