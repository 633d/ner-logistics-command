import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Panel } from "@/components/kit/Panel";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Control room preferences, alert notification rules and regional threshold settings for the NER prototype.",
      },
      { property: "og:title", content: "Settings — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Control room preferences, alert notification rules and regional threshold settings for the NER prototype.",
      },
    ],
  }),
  component: SettingsPage,
});

function Row({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="min-w-56 flex-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-2 xl:gap-6">
      <Panel title="Control Room Preferences" description="Applies to this operator console" actions={<SimulationTag label="Not persisted" />}>
        <div className="divide-y divide-border">
          <Row title="Control room" description="Primary duty station for this session">
            <Select defaultValue="Guwahati">
              <SelectTrigger className="w-44 bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Guwahati">Guwahati Command</SelectItem>
                <SelectItem value="Shillong">Shillong Regional</SelectItem>
                <SelectItem value="Imphal">Imphal Regional</SelectItem>
              </SelectContent>
            </Select>
          </Row>
          <Row title="Default map view" description="View loaded on the overview page">
            <Select defaultValue="network">
              <SelectTrigger className="w-44 bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="network">Full NER network</SelectItem>
                <SelectItem value="corridor">Assigned corridors</SelectItem>
                <SelectItem value="incidents">Incident focus</SelectItem>
              </SelectContent>
            </Select>
          </Row>
          <Row title="Auto-refresh feeds" description="Refresh telemetry and incident panels automatically">
            <Switch defaultChecked />
          </Row>
          <Row title="Compact density" description="Tighter row spacing across tables">
            <Switch defaultChecked />
          </Row>
        </div>
      </Panel>

      <Panel title="Alert Notifications" description="Who gets told, and how" actions={<SimulationTag label="Not persisted" />}>
        <div className="divide-y divide-border">
          <Row title="Critical disruption alerts" description="Landslides and full closures on active corridors">
            <Switch defaultChecked />
          </Row>
          <Row title="Delay warnings" description="Raised when a consignment slips beyond tolerance">
            <Switch defaultChecked />
          </Row>
          <Row title="Field report intake" description="Notify when new accessibility reports arrive">
            <Switch />
          </Row>
          <Row title="Escalation email" description="Recipient for critical incident summaries">
            <Input className="w-56 bg-background" defaultValue="control.room@ner-demo.gov" />
          </Row>
        </div>
      </Panel>

      <Panel
        title="Regional Thresholds"
        description="Trigger points used by the Phase 2 scoring engine"
        actions={<SimulationTag />}
        className="xl:col-span-2"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <Label className="text-xs">Minimum accessibility index</Label>
            <Slider defaultValue={[70]} max={100} step={1} className="mt-3" />
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">Recommend routes at or above 70 / 100</p>
          </div>
          <div>
            <Label className="text-xs">Maximum risk score</Label>
            <Slider defaultValue={[45]} max={100} step={1} className="mt-3" />
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">Flag corridors above 45 / 100</p>
          </div>
          <div>
            <Label className="text-xs">Rainfall disruption trigger</Label>
            <Slider defaultValue={[15]} max={50} step={1} className="mt-3" />
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">Advisory issued above 15 mm/h</p>
          </div>
        </div>
        <Separator className="my-4" />
        <div className="flex justify-end gap-2">
          <Button variant="outline">Reset to defaults</Button>
          <Button onClick={() => toast.info("Demo mode — thresholds are not saved.")}>Save preferences</Button>
        </div>
      </Panel>
    </div>
  );
}
