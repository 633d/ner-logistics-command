import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRightLeft, Compass } from "lucide-react";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Panel } from "@/components/kit/Panel";
import { RouteCard } from "@/components/kit/RouteCard";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { nerCities, riskMatrix, routeOptions, terrainProfile } from "@/data/demo";

export const Route = createFileRoute("/route-intelligence")({
  head: () => ({
    meta: [
      { title: "Route Intelligence — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Corridor planner mock-up with terrain profile and risk matrix for Northeast India routes.",
      },
      { property: "og:title", content: "Route Intelligence — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Corridor planner mock-up with terrain profile and risk matrix for Northeast India routes.",
      },
    ],
  }),
  component: RouteIntelligence,
});

function RouteIntelligence() {
  const [origin, setOrigin] = useState("Guwahati");
  const [destination, setDestination] = useState("Tawang");

  return (
    <div className="space-y-4 xl:space-y-6">
      <Panel
        title="Corridor Planner"
        description="Select an origin and destination to compare candidate corridors"
        actions={<SimulationTag />}
      >
        <div className="flex flex-wrap items-end gap-3">
          <div className="grid min-w-44 gap-1.5">
            <Label>Origin</Label>
            <Select value={origin} onValueChange={setOrigin}>
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {nerCities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ArrowRightLeft className="mb-2.5 size-4 text-muted-foreground" />
          <div className="grid min-w-44 gap-1.5">
            <Label>Destination</Label>
            <Select value={destination} onValueChange={setDestination}>
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {nerCities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => toast.info("Phase 1 mock-up — showing the stored Guwahati → Tawang comparison.")}>
            <Compass className="size-4" /> Compute corridors
          </Button>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {routeOptions.map((r) => (
            <RouteCard key={r.id} route={r} />
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-2 xl:gap-6">
        <Panel
          title="Terrain Profile Preview"
          description={`${origin} → ${destination} · elevation in metres`}
          actions={<SimulationTag label="Simulated" />}
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={terrainProfile}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="km" stroke="var(--muted-foreground)" fontSize={11} unit=" km" />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} unit=" m" width={54} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="elevation"
                  stroke="var(--primary)"
                  fill="var(--info-soft)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Risk Matrix" description="Comparative exposure by corridor" actions={<SimulationTag label="Simulated" />} bodyClassName="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Factor</TableHead>
                <TableHead>Route A</TableHead>
                <TableHead>Route B</TableHead>
                <TableHead>Route C</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riskMatrix.map((r) => (
                <TableRow key={r.factor}>
                  <TableCell className="text-xs font-medium text-foreground">{r.factor}</TableCell>
                  <TableCell className="text-xs">{r.a}</TableCell>
                  <TableCell className="text-xs">{r.b}</TableCell>
                  <TableCell className="text-xs">{r.c}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
      </div>
    </div>
  );
}
