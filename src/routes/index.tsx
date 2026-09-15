import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Package, Truck } from "lucide-react";
import { MetricCard } from "@/components/kit/MetricCard";
import { NetworkMap } from "@/components/kit/NetworkMap";
import { Panel } from "@/components/kit/Panel";
import { AlertCard } from "@/components/kit/AlertCard";
import { RouteCard } from "@/components/kit/RouteCard";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { StatusBadge, priorityTone, statusTone } from "@/components/kit/StatusBadge";
import { alerts, deliveries, metrics, routeOptions } from "@/data/demo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Operations Overview — NER Logistics Intelligence" },
      {
        name: "description",
        content:
          "Command-centre overview of deliveries, fleet movement, disruptions and corridor intelligence across Northeast India.",
      },
      { property: "og:title", content: "Operations Overview — NER Logistics Intelligence" },
      {
        property: "og:description",
        content:
          "Command-centre overview of deliveries, fleet movement, disruptions and corridor intelligence across Northeast India.",
      },
    ],
  }),
  component: Overview,
});

function Overview() {
  const active = deliveries.filter((d) => d.status !== "Delivered").slice(0, 4);

  return (
    <div className="space-y-4 xl:space-y-6">
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Operations Summary
          </h2>
          <SimulationTag />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3 xl:gap-6">
        <NetworkMap className="xl:col-span-2" />

        <Panel
          title="Network Alerts"
          description="Open disruptions affecting current consignments"
          actions={<SimulationTag label="Simulated" />}
          bodyClassName="space-y-3 p-4"
        >
          {alerts.map((a) => (
            <AlertCard key={a.id} alert={a} />
          ))}
          <Button asChild variant="outline" className="w-full">
            <Link to="/disruptions">
              Open disruption board <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Panel>
      </div>

      <Panel
        title="Active Deliveries"
        description="Consignments currently moving on the NER network"
        actions={
          <>
            <SimulationTag label="Simulated" />
            <Button asChild size="sm" variant="outline">
              <Link to="/deliveries">All deliveries</Link>
            </Button>
          </>
        }
        bodyClassName="divide-y divide-border"
      >
        {active.map((d) => (
          <article key={d.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Package className="size-4" />
            </span>
            <div className="min-w-48 flex-1">
              <p className="text-sm font-semibold text-foreground">Cargo: {d.cargo}</p>
              <p className="font-mono text-[11px] text-muted-foreground">
                {d.origin} → {d.destination} · {d.id}
              </p>
            </div>
            <StatusBadge tone={priorityTone(d.priority)}>{d.priority}</StatusBadge>
            <span className="flex items-center gap-1 font-mono text-xs text-foreground">
              <Clock className="size-3.5 text-muted-foreground" /> ETA {d.eta}
            </span>
            <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <Truck className="size-3.5" /> {d.vehicle}
            </span>
            <StatusBadge tone={statusTone(d.status)} dot>
              {d.status}
            </StatusBadge>
          </article>
        ))}
      </Panel>

      <Panel
        title="Route Intelligence Preview — Guwahati → Tawang"
        description="Candidate corridors scored on accessibility and risk"
        actions={
          <>
            <SimulationTag />
            <Button asChild size="sm" variant="outline">
              <Link to="/route-intelligence">Open planner</Link>
            </Button>
          </>
        }
      >
        <div className="grid gap-3 lg:grid-cols-3">
          {routeOptions.map((r) => (
            <RouteCard key={r.id} route={r} />
          ))}
        </div>
      </Panel>
    </div>
  );
}
