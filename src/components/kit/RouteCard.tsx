import { CheckCircle2, Gauge, Mountain, Route as RouteIcon, Timer } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";
import type { RouteOption } from "@/data/demo";

function Meter({ label, value, tone }: { label: string; value: number; tone: "success" | "warning" | "danger" }) {
  const bar = tone === "success" ? "bg-success" : tone === "warning" ? "bg-warning" : "bg-danger";
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
        <span>{label}</span>
        <span className="font-mono text-foreground">{value}</span>
      </div>
      <div className="mt-1 h-1.5 w-full rounded-full bg-muted">
        <div className={cn("h-1.5 rounded-full", bar)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function RouteCard({ route }: { route: RouteOption }) {
  return (
    <article
      className={cn(
        "rounded-lg border bg-card p-4",
        route.recommended ? "border-primary/45 ring-1 ring-primary/15" : "border-border",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <RouteIcon className={cn("size-4", route.recommended ? "text-primary" : "text-muted-foreground")} />
            {route.name}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{route.via}</p>
        </div>
        {route.recommended ? (
          <StatusBadge tone="info">
            <CheckCircle2 className="size-3" /> Recommended
          </StatusBadge>
        ) : (
          <StatusBadge tone="neutral">Alternative</StatusBadge>
        )}
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-md border border-border bg-surface px-2 py-1.5">
          <dt className="flex items-center gap-1 text-muted-foreground">
            <Gauge className="size-3" /> Distance
          </dt>
          <dd className="font-mono text-sm font-semibold text-foreground">{route.distance}</dd>
        </div>
        <div className="rounded-md border border-border bg-surface px-2 py-1.5">
          <dt className="flex items-center gap-1 text-muted-foreground">
            <Timer className="size-3" /> ETA
          </dt>
          <dd className="font-mono text-sm font-semibold text-foreground">{route.eta}</dd>
        </div>
      </dl>

      <div className="mt-3 space-y-2.5">
        <Meter
          label="Accessibility index"
          value={route.accessibility}
          tone={route.accessibility >= 80 ? "success" : route.accessibility >= 65 ? "warning" : "danger"}
        />
        <Meter
          label="Risk score"
          value={route.risk}
          tone={route.risk <= 35 ? "success" : route.risk <= 55 ? "warning" : "danger"}
        />
      </div>

      <p className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground">
        <Mountain className="size-3" /> {route.terrain}
      </p>
    </article>
  );
}
