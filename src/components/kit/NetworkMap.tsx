import { Truck, TriangleAlert, Layers } from "lucide-react";
import { SimulationTag } from "./SimulationTag";
import { cn } from "@/lib/utils";
import { mapDisruptions, mapNodes, mapRoutes, mapVehicles } from "@/data/demo";

/**
 * Phase 1 schematic placeholder canvas for the NER logistics network.
 * Coordinates are illustrative only — replaced by a real map layer in Phase 2.
 */
export function NetworkMap({
  title = "Live Logistics Network — Northeast India",
  className,
  compact = false,
}: {
  title?: string;
  className?: string;
  compact?: boolean;
}) {
  const node = (id: string) => mapNodes.find((n) => n.id === id)!;

  return (
    <section
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
        className,
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-4 py-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
            <Layers className="size-4 text-primary" />
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Schematic corridor view · map layer arrives in Phase 2
          </p>
        </div>
        <SimulationTag label="Map Placeholder · Simulation" />
      </header>

      <div
        className={cn(
          "relative w-full flex-1 bg-background grid-canvas",
          compact ? "min-h-[320px]" : "min-h-[440px]",
        )}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {mapRoutes.map((r) => {
            const a = node(r.from);
            const b = node(r.to);
            const recommended = r.kind === "recommended";
            return (
              <line
                key={r.id}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={recommended ? "var(--primary)" : "var(--border-strong)"}
                strokeWidth={recommended ? 0.55 : 0.4}
                strokeDasharray={recommended ? undefined : "1.6 1.4"}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {mapNodes.map((n) => (
          <div
            key={n.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <button
              type="button"
              className={cn(
                "group relative flex items-center gap-1.5 rounded-md border bg-card px-1.5 py-1 text-[11px] font-semibold shadow-sm transition-colors hover:border-primary hover:text-primary",
                n.hub ? "border-primary/50 text-primary" : "border-border text-foreground",
              )}
            >
              <span
                className={cn(
                  "size-2 rounded-full ring-2 ring-card",
                  n.hub ? "bg-primary" : "bg-foreground/60",
                )}
              />
              {n.name}
            </button>
          </div>
        ))}

        {mapVehicles.map((v) => (
          <div
            key={v.id}
            title={`${v.id} · simulated position`}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md border border-primary/40 bg-info-soft p-1 text-primary shadow-sm"
            style={{ left: `${v.x}%`, top: `${v.y}%` }}
          >
            <Truck className="size-3.5" />
          </div>
        ))}

        {mapDisruptions.map((d) => (
          <div
            key={d.id}
            title={`${d.label} · simulated disruption`}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          >
            <div className="flex items-center gap-1 rounded-md border border-danger/40 bg-danger-soft px-1.5 py-0.5 text-[10px] font-semibold text-danger shadow-sm">
              <TriangleAlert className="size-3" />
              {d.label}
            </div>
          </div>
        ))}
      </div>

      <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border bg-surface px-4 py-2.5 text-[11px] font-medium text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-6 rounded bg-primary" /> Recommended route
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-6 rounded border-t-2 border-dashed border-border-strong" /> Alternative route
        </span>
        <span className="flex items-center gap-1.5">
          <TriangleAlert className="size-3 text-danger" /> Disruption
        </span>
        <span className="flex items-center gap-1.5">
          <Truck className="size-3 text-primary" /> Active vehicle
        </span>
      </footer>
    </section>
  );
}
