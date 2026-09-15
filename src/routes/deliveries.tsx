import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/kit/Panel";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { StatusBadge, priorityTone, statusTone } from "@/components/kit/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { deliveries, nerCities, type Delivery } from "@/data/demo";

export const Route = createFileRoute("/deliveries")({
  head: () => ({
    meta: [
      { title: "Deliveries — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Searchable consignment register with status, priority and corridor filters for the NER network prototype.",
      },
      { property: "og:title", content: "Deliveries — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Searchable consignment register with status, priority and corridor filters for the NER network prototype.",
      },
    ],
  }),
  component: DeliveriesPage,
});

function DeliveriesPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [corridor, setCorridor] = useState("all");
  const [selected, setSelected] = useState<Delivery | null>(null);

  const corridors = useMemo(() => Array.from(new Set(deliveries.map((d) => d.corridor))), []);

  const rows = deliveries.filter((d) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.cargo.toLowerCase().includes(q) ||
      d.id.toLowerCase().includes(q) ||
      d.corridor.toLowerCase().includes(q) ||
      d.vehicle.toLowerCase().includes(q);
    return (
      matchesQuery &&
      (status === "all" || d.status === status) &&
      (priority === "all" || d.priority === priority) &&
      (corridor === "all" || d.corridor === corridor)
    );
  });

  return (
    <div className="space-y-4">
      <Panel
        title="Consignment Register"
        description={`${rows.length} of ${deliveries.length} consignments shown`}
        actions={
          <>
            <SimulationTag />
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="size-4" /> New Delivery
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>New Delivery (Demo)</DialogTitle>
                  <DialogDescription>
                    Phase 1 form mock-up. Nothing is saved — the register stays on simulation data.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                  <div className="grid gap-1.5">
                    <Label htmlFor="cargo">Cargo description</Label>
                    <Input id="cargo" placeholder="e.g. Medical Supplies" />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label>Origin</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select city" />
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
                    <div className="grid gap-1.5">
                      <Label>Destination</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select city" />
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
                  </div>
                  <div className="grid gap-1.5">
                    <Label>Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Normal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={() => toast.info("Demo mode — consignment not created.")}>
                    Queue consignment
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        }
        bodyClassName="p-0"
      >
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-surface px-4 py-3">
          <div className="relative min-w-56 flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cargo, ID, corridor or vehicle"
              className="h-9 bg-background pl-8"
            />
          </div>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="h-9 w-40 bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="In Transit">In Transit</SelectItem>
              <SelectItem value="On Schedule">On Schedule</SelectItem>
              <SelectItem value="Delayed">Delayed</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger className="h-9 w-36 bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All priorities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
            </SelectContent>
          </Select>
          <Select value={corridor} onValueChange={setCorridor}>
            <SelectTrigger className="h-9 w-52 bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All corridors</SelectItem>
              {corridors.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Consignment</TableHead>
              <TableHead>Corridor</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>ETA</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Status</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((d) => (
              <TableRow key={d.id} className="cursor-pointer" onClick={() => setSelected(d)}>
                <TableCell>
                  <p className="text-sm font-semibold text-foreground">{d.cargo}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">{d.id}</p>
                </TableCell>
                <TableCell className="text-xs">{d.corridor}</TableCell>
                <TableCell>
                  <StatusBadge tone={priorityTone(d.priority)}>{d.priority}</StatusBadge>
                </TableCell>
                <TableCell className="font-mono text-xs">{d.eta}</TableCell>
                <TableCell className="font-mono text-xs">{d.vehicle}</TableCell>
                <TableCell className="w-32">
                  <Progress value={d.progress} className="h-1.5" />
                  <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
                    {d.progress}%
                  </span>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={statusTone(d.status)} dot>
                    {d.status}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-10 text-center text-sm text-muted-foreground">
                  No consignments match the current filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Panel>

      <Sheet open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>{selected.cargo}</SheetTitle>
                <SheetDescription className="font-mono text-xs">
                  {selected.id} · {selected.corridor}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-4 px-4 pb-6">
                <div className="flex flex-wrap gap-2">
                  <StatusBadge tone={priorityTone(selected.priority)}>{selected.priority}</StatusBadge>
                  <StatusBadge tone={statusTone(selected.status)} dot>
                    {selected.status}
                  </StatusBadge>
                  <SimulationTag label="Simulated record" />
                </div>
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    ["Origin", selected.origin],
                    ["Destination", selected.destination],
                    ["ETA", selected.eta],
                    ["Assigned vehicle", selected.vehicle],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-md border border-border bg-surface px-2.5 py-2">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Corridor progress</p>
                  <Progress value={selected.progress} className="mt-2 h-2" />
                </div>
                <div className="rounded-md border border-border bg-surface p-3">
                  <p className="text-xs font-semibold text-foreground">Operator notes</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{selected.notes}</p>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
