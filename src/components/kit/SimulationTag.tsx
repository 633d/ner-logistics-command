import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

export function SimulationTag({
  label = "Demo Simulation Data",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-dashed border-border-strong bg-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground",
        className,
      )}
    >
      <FlaskConical className="size-3" />
      {label}
    </span>
  );
}
