import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "@/components/kit/Panel";
import { AlertCard } from "@/components/kit/AlertCard";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { StatusBadge, severityTone } from "@/components/kit/StatusBadge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { alerts, incidents } from "@/data/demo";
import { cn } from "@/lib/utils";

const types = ["All", "Landslide", "Flood", "Closure", "Bridge Constraint"] as const;

export const Route = createFileRoute("/disruptions")({
  head: () => ({
    meta: [
      { title: "Disruptions — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Incident board for landslides, floods, closures and bridge constraints across NER highways.",
      },
      { property: "og:title", content: "Disruptions — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Incident board for landslides, floods, closures and bridge constraints across NER highways.",
      },
    ],
  }),
  component: DisruptionsPage,
});

function DisruptionsPage() {
  const [type, setType] = useState<(typeof types)[number]>("All");
  const rows = incidents.filter((i) => type === "All" || i.type === type);

  return (
    <div className="space-y-4 xl:space-y-6">
      <Panel
        title="Priority Alerts"
        description="Disruptions currently impacting consignments"
        actions={<SimulationTag />}
        bodyClassName="grid gap-3 p-4 lg:grid-cols-3"
      >
        {alerts.map((a) => (
          <AlertCard key={a.id} alert={a} />
        ))}
      </Panel>

      <Panel
        title="Incident Register"
        description={`${rows.length} incidents`}
        actions={
          <>
            <SimulationTag label="Simulated" />
            <div className="flex flex-wrap gap-1">
              {types.map((t) => (
                <Button
                  key={t}
                  size="sm"
                  variant={type === t ? "default" : "outline"}
                  className={cn("h-8 text-xs")}
                  onClick={() => setType(t)}
                >
                  {t}
                </Button>
              ))}
            </div>
          </>
        }
        bodyClassName="p-0"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Incident</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Highway</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Reported</TableHead>
              <TableHead>Outlook</TableHead>
              <TableHead>Deliveries</TableHead>
              <TableHead>Severity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((i) => (
              <TableRow key={i.id}>
                <TableCell className="font-mono text-xs font-semibold">{i.id}</TableCell>
                <TableCell className="text-xs">{i.type}</TableCell>
                <TableCell className="font-mono text-xs">{i.highway}</TableCell>
                <TableCell className="text-xs">{i.location}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{i.reported}</TableCell>
                <TableCell className="text-xs">{i.eta}</TableCell>
                <TableCell className="font-mono text-xs">{i.affected}</TableCell>
                <TableCell>
                  <StatusBadge tone={severityTone(i.severity)} dot>
                    {i.severity}
                  </StatusBadge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  );
}
