import { createFileRoute } from "@tanstack/react-router";
import { ClipboardPlus } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/kit/Panel";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { StatusBadge, statusTone } from "@/components/kit/StatusBadge";
import { MetricCard } from "@/components/kit/MetricCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fieldReports } from "@/data/demo";

export const Route = createFileRoute("/field-reports")({
  head: () => ({
    meta: [
      { title: "Field Reports — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Accessibility reports from field personnel with verification status, for the NER logistics prototype.",
      },
      { property: "og:title", content: "Field Reports — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Accessibility reports from field personnel with verification status, for the NER logistics prototype.",
      },
    ],
  }),
  component: FieldReportsPage,
});

function FieldReportsPage() {
  return (
    <div className="space-y-4 xl:space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Reports Today" value="5" trend="+2 vs yesterday" direction="up" tone="info" badge="Intake" />
        <MetricCard label="Verified" value="2" trend="Cross-checked by PWD" tone="success" badge="Verified" />
        <MetricCard label="Pending Review" value="2" trend="Awaiting duty officer" tone="warning" badge="Queue" />
        <MetricCard label="Blocked Corridors" value="1" trend="Border road km 42" tone="danger" badge="Critical" />
      </div>

      <Panel
        title="Accessibility Reports"
        description="Ground observations submitted by patrols, PWD officers and volunteers"
        actions={
          <>
            <SimulationTag />
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <ClipboardPlus className="size-4" /> Submit Report
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Submit Field Report (Demo)</DialogTitle>
                  <DialogDescription>
                    Phase 1 form mock-up — submissions are not stored anywhere.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                  <div className="grid gap-1.5">
                    <Label htmlFor="reporter">Reporter name</Label>
                    <Input id="reporter" placeholder="e.g. Const. D. Sharma" />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="corridor">Corridor / location</Label>
                    <Input id="corridor" placeholder="e.g. NH-13 Sela Pass" />
                  </div>
                  <div className="grid gap-1.5">
                    <Label>Accessibility</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Passable">Passable</SelectItem>
                        <SelectItem value="Restricted">Restricted</SelectItem>
                        <SelectItem value="Blocked">Blocked</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="observation">Observation</Label>
                    <Textarea id="observation" rows={4} placeholder="Describe surface, obstruction, weather..." />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={() => toast.info("Demo mode — report not submitted.")}>
                    Send for verification
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        }
        bodyClassName="divide-y divide-border p-0"
      >
        {fieldReports.map((r) => (
          <article key={r.id} className="flex flex-wrap items-start gap-3 px-4 py-3">
            <div className="min-w-56 flex-1">
              <p className="text-sm font-semibold text-foreground">{r.corridor}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{r.observation}</p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {r.id} · {r.reporter} · {r.role} · {r.submitted}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone={statusTone(r.accessibility)}>{r.accessibility}</StatusBadge>
              <StatusBadge tone={statusTone(r.verification)} dot>
                {r.verification}
              </StatusBadge>
            </div>
          </article>
        ))}
      </Panel>
    </div>
  );
}
