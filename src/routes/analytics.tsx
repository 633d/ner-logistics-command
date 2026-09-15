import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Panel } from "@/components/kit/Panel";
import { MetricCard } from "@/components/kit/MetricCard";
import { SimulationTag } from "@/components/kit/SimulationTag";
import { corridorThroughput, reliabilityTrend, weatherImpact } from "@/data/demo";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — NER Logistics Intelligence" },
      {
        name: "description",
        content: "Delivery reliability, weather impact and corridor throughput charts on simulated NER operations data.",
      },
      { property: "og:title", content: "Analytics — NER Logistics Intelligence" },
      {
        property: "og:description",
        content: "Delivery reliability, weather impact and corridor throughput charts on simulated NER operations data.",
      },
    ],
  }),
  component: AnalyticsPage,
});

const tooltipStyle = { borderRadius: 8, border: "1px solid var(--border)", fontSize: 12 };

function AnalyticsPage() {
  return (
    <div className="space-y-4 xl:space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="On-Time Rate (6w)" value="94%" trend="+6 pts since W1" direction="up" tone="success" badge="Improving" />
        <MetricCard label="Avg Corridor Delay" value="1h 42m" trend="-18m vs last month" direction="down" tone="info" badge="Delay" />
        <MetricCard label="Monsoon Disruptions" value="24" trend="Peak in July" direction="up" tone="warning" badge="Seasonal" />
        <MetricCard label="Loads Moved (30d)" value="590" trend="Across 6 corridors" tone="info" badge="Volume" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2 xl:gap-6">
        <Panel title="Delivery Reliability" description="On-time vs delayed share, last 6 weeks" actions={<SimulationTag />}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reliabilityTrend}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="week" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} unit="%" width={44} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="onTime" name="On time" stroke="var(--chart-2)" strokeWidth={2} />
                <Line type="monotone" dataKey="delayed" name="Delayed" stroke="var(--chart-4)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Weather Impact" description="Rainfall (mm) vs recorded disruptions" actions={<SimulationTag />}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weatherImpact}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis yAxisId="left" stroke="var(--muted-foreground)" fontSize={11} width={44} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--muted-foreground)" fontSize={11} width={34} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="rainfall" name="Rainfall (mm)" fill="var(--chart-1)" radius={[3, 3, 0, 0]} />
                <Bar yAxisId="right" dataKey="disruptions" name="Disruptions" fill="var(--chart-3)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel title="Corridor Throughput" description="Loads moved per corridor, last 30 days" actions={<SimulationTag />}>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={corridorThroughput} layout="vertical">
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} />
              <YAxis type="category" dataKey="corridor" stroke="var(--muted-foreground)" fontSize={11} width={90} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="loads" name="Loads" fill="var(--chart-1)" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}
