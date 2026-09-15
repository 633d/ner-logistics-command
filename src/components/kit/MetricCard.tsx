import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { StatusBadge, type Tone } from "./StatusBadge";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  trend,
  direction = "flat",
  tone = "info",
  badge,
}: {
  label: string;
  value: string;
  trend?: string;
  direction?: "up" | "down" | "flat";
  tone?: Tone;
  badge?: string;
}) {
  const TrendIcon = direction === "up" ? ArrowUpRight : direction === "down" ? ArrowDownRight : Minus;

  return (
    <div className="rounded-lg border border-border bg-card p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        {badge && <StatusBadge tone={tone}>{badge}</StatusBadge>}
      </div>
      <p className="mt-3 font-mono text-3xl font-semibold leading-none tracking-tight text-foreground">
        {value}
      </p>
      {trend && (
        <p
          className={cn(
            "mt-2 flex items-center gap-1 text-xs font-medium",
            direction === "flat" ? "text-muted-foreground" : "text-foreground",
          )}
        >
          <TrendIcon className="size-3.5" />
          {trend}
        </p>
      )}
    </div>
  );
}
