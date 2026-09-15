import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 xl:p-6">{children}</main>
        <footer className="border-t border-border bg-surface px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          SIH26002 · Smart Logistics &amp; Accessibility Intelligence Platform · Phase 1 prototype · all data simulated
        </footer>
      </div>
    </div>
  );
}
