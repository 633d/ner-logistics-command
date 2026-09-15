import { Link } from "@tanstack/react-router";
import {
  Activity,
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  PackageSearch,
  Route,
  Settings,
  Truck,
  TriangleAlert,
  Radar,
} from "lucide-react";

export const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/live-operations", label: "Live Operations", icon: Activity },
  { to: "/deliveries", label: "Deliveries", icon: PackageSearch },
  { to: "/vehicles", label: "Vehicles", icon: Truck },
  { to: "/route-intelligence", label: "Route Intelligence", icon: Route },
  { to: "/disruptions", label: "Disruptions", icon: TriangleAlert },
  { to: "/field-reports", label: "Field Reports", icon: ClipboardList },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
] as const;

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-surface lg:flex">
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-4">
        <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Radar className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground">NER Logistics</p>
          <p className="truncate font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Intelligence Platform
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-2">
        <p className="px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Control Room
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-border p-2">
        <Link
          to="/settings"
          className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
        >
          <Settings className="size-4" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
