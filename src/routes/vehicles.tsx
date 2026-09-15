import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BatteryCharging, Fuel, MapPin, Route as RouteIcon, User } from "lucide-react";
import { Panel } from "@/components/kit/Panel";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { StatusBadge, statusTone } from "@/components/kit/StatusBadge";
import { MetricCard } from "@/components/kit/MetricCard";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { vehicles } from "@/data/demo";

export const Route = createFileRoute("/vehicles")({
  head: () => ({
    meta: [
      { title: "Fleet & Vehicles — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Fleet grid with vehicle type, capacity, fuel or battery level and current corridor assignment.",
      },
      { property: "og:title", content: "Fleet & Vehicles — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Fleet grid with vehicle type, capacity, fuel or battery level and current corridor assignment.",
      },
    ],
  }),
  component: VehiclesPage,
});

function VehiclesPage() {
  const [status, setStatus] = useState("all");
  const rows = vehicles.filter((v) => status === "all" || v.status === status);

  return (
    <div className="space-y-4 xl:space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Fleet Size" value="10" trend="2 units unassigned" tone="info" badge="Fleet" />
        <MetricCard label="In Transit" value="7" trend="Utilisation 70%" direction="up" tone="success" badge="Active" />
        <MetricCard label="Idle at Depot" value="2" trend="Ready for tasking" tone="info" badge="Standby" />
        <MetricCard label="In Maintenance" value="1" trend="Recovery unit, bay 2" tone="warning" badge="Workshop" />
      </div>

      <Panel
        title="Fleet Grid"
        description={`${rows.length} vehicles shown`}
        actions={
          <>
            <SimulationTag />
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="h-9 w-40 bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="In Transit">In Transit</SelectItem>
                <SelectItem value="Idle">Idle</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </>
        }
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((v) => {
            const EnergyIcon = v.energyType === "Battery" ? BatteryCharging : Fuel;
            const low = v.energy < 30;
            return (
              <article key={v.id} className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-sm font-semibold text-foreground">{v.id}</p>
                    <p className="text-xs text-muted-foreground">{v.type}</p>
                  </div>
                  <StatusBadge tone={statusTone(v.status)} dot>
                    {v.status}
                  </StatusBadge>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] font-medium">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <EnergyIcon className="size-3.5" /> {v.energyType} level
                  </span>
                  <span className={low ? "font-mono text-danger" : "font-mono text-foreground"}>
                    {v.energy}%
                  </span>
                </div>
                <Progress value={v.energy} className="mt-1.5 h-1.5" />

                <dl className="mt-3 space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <RouteIcon className="size-3.5" />
                    <span className="text-foreground">{v.route}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="size-3.5" />
                    <span className="text-foreground">{v.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <User className="size-3.5" />
                    <span className="text-foreground">{v.driver}</span>
                  </div>
                  <div className="pt-1 font-mono text-muted-foreground">Capacity {v.capacity}</div>
                </dl>
              </article>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
