import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/kit/StatusBadge";
import { navItems } from "./Sidebar";

const titles: Record<string, string> = {
  "/": "Operations Overview",
  "/live-operations": "Live Operations",
  "/deliveries": "Deliveries",
  "/vehicles": "Fleet & Vehicles",
  "/route-intelligence": "Route Intelligence",
  "/disruptions": "Disruptions",
  "/field-reports": "Field Reports",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const title = titles[pathname] ?? "Operations Overview";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
      <div className="flex flex-wrap items-center gap-3 px-4 py-2.5">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation">
              <Menu className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SheetTitle className="border-b border-border px-4 py-3 text-sm">NER Logistics</SheetTitle>
            <nav className="space-y-1 p-2">
              {[...navItems, { to: "/settings", label: "Settings", icon: navItems[0].icon }].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <div className="min-w-0">
          <nav className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>NER Network</span>
            <ChevronRight className="size-3" />
            <span>Control Room</span>
            <ChevronRight className="size-3" />
            <span className="text-foreground">{title}</span>
          </nav>
          <h1 className="truncate text-base font-semibold tracking-tight text-foreground">{title}</h1>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <StatusBadge tone="warning" dot className="hidden md:inline-flex">
            Demo Mode • NER Network Simulation
          </StatusBadge>

          <div className="relative hidden xl:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search deliveries, vehicles, corridors"
              className="h-9 w-72 bg-background pl-8 text-sm"
            />
          </div>

          <Button variant="outline" size="icon" className="relative" aria-label="Notifications">
            <Bell className="size-4" />
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-danger font-mono text-[9px] font-bold text-danger-foreground">
              3
            </span>
          </Button>

          <div className="flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              SA
            </span>
            <div className="hidden leading-tight sm:block">
              <p className="text-xs font-semibold text-foreground">Saad Ali</p>
              <p className="font-mono text-[10px] uppercase text-muted-foreground">Duty Operator</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border bg-warning-soft px-4 py-1 md:hidden">
        <p className="font-mono text-[10px] uppercase tracking-widest text-warning-foreground">
          Demo Mode • NER Network Simulation
        </p>
      </div>
    </header>
  );
}
