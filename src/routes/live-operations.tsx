import { createFileRoute } from "@tanstack/react-router";
import { Activity, Radio } from "lucide-react";
import { NetworkMap } from "@/components/kit/NetworkMap";
import { Panel } from "@/components/kit/Panel";
import { FeedList } from "@/components/kit/FeedList";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { StatusBadge, statusTone } from "@/components/kit/StatusBadge";
import { incidentFeed, telemetryFeed, vehicles } from "@/data/demo";

export const Route = createFileRoute("/live-operations")({
  head: () => ({
    meta: [
      { title: "Live Operations — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Dual-pane live operations view with simulated vehicle telemetry and incident feeds for the NER network.",
      },
      { property: "og:title", content: "Live Operations — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Dual-pane live operations view with simulated vehicle telemetry and incident feeds for the NER network.",
      },
    ],
  }),
  component: LiveOperations,
});

function LiveOperations() {
  const inTransit = vehicles.filter((v) => v.status === "In Transit");

  return (
    <div className="grid gap-4 xl:grid-cols-3 xl:gap-6">
      <div className="space-y-4 xl:col-span-2 xl:space-y-6">
        <NetworkMap title="Live Network Tracking — Northeast India" />
        <Panel
          title="Active Vehicle Telemetry"
          description="Simulated sensor stream, 30-second cadence"
          actions={
            <StatusBadge tone="success" dot>
              Stream Active
            </StatusBadge>
          }
          bodyClassName="p-0"
        >
          <FeedList
            items={telemetryFeed.map((t) => ({
              time: t.time,
              label: t.vehicle,
              message: t.message,
              tone: t.tone,
            }))}
          />
        </Panel>
      </div>

      <div className="space-y-4 xl:space-y-6">
        <Panel
          title="Live Incident Feed"
          description="Chronological network events"
          actions={<SimulationTag label="Simulated" />}
          bodyClassName="p-0"
        >
          <FeedList items={incidentFeed} />
        </Panel>

        <Panel
          title="Vehicles on Corridor"
          description={`${inTransit.length} units currently moving`}
          actions={<Activity className="size-4 text-primary" />}
          bodyClassName="divide-y divide-border p-0"
        >
          {inTransit.map((v) => (
            <div key={v.id} className="flex items-center justify-between gap-2 px-4 py-2.5">
              <div>
                <p className="font-mono text-xs font-semibold text-foreground">{v.id}</p>
                <p className="text-[11px] text-muted-foreground">{v.route}</p>
              </div>
              <div className="text-right">
                <StatusBadge tone={statusTone(v.status)}>{v.status}</StatusBadge>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  {v.energyType} {v.energy}%
                </p>
              </div>
            </div>
          ))}
        </Panel>

        <Panel title="Control Room Channel" description="Radio log placeholder" bodyClassName="p-4">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Radio className="size-4 text-primary" />
            Voice and dispatch channels are stubbed for Phase 1. Messages shown here are illustrative.
          </p>
        </Panel>
      </div>
    </div>
  );
}
