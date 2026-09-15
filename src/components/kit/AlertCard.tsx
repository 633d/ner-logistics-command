import { AlertTriangle, Clock, MapPin, OctagonAlert } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";
import type { Alert } from "@/data/demo";

export function AlertCard({ alert }: { alert: Alert }) {
  const critical = alert.severity === "critical";
  const Icon = critical ? OctagonAlert : AlertTriangle;

  return (
    <article
      className={cn(
        "rounded-lg border-l-4 border border-border bg-card p-3",
        critical ? "border-l-danger bg-danger-soft/40" : "border-l-warning bg-warning-soft/40",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <Icon className={cn("mt-0.5 size-4 shrink-0", critical ? "text-danger" : "text-warning")} />
          <div>
            <h3 className="text-sm font-semibold text-foreground">{alert.title}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3" />
              {alert.location}
            </p>
          </div>
        </div>
        <StatusBadge tone={critical ? "danger" : "warning"} dot>
          {critical ? "Critical" : "Caution"}
        </StatusBadge>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-foreground/80">{alert.detail}</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="size-3" /> {alert.raised}
        </span>
        <span>{alert.impact}</span>
        <span>{alert.id}</span>
      </div>
    </article>
  );
}
