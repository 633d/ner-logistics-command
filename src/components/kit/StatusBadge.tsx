import { cn } from "@/lib/utils";

export type Tone = "info" | "success" | "warning" | "danger" | "neutral";

const toneClass: Record<Tone, string> = {
  info: "bg-info-soft text-info border-info/25",
  success: "bg-success-soft text-success border-success/25",
  warning: "bg-warning-soft text-warning-foreground border-warning/35",
  danger: "bg-danger-soft text-danger border-danger/25",
  neutral: "bg-muted text-muted-foreground border-border",
};

export function StatusBadge({
  children,
  tone = "neutral",
  dot = false,
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        toneClass[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function priorityTone(priority: string): Tone {
  if (priority === "critical") return "danger";
  if (priority === "high") return "warning";
  return "info";
}

export function statusTone(status: string): Tone {
  switch (status) {
    case "In Transit":
      return "info";
    case "On Schedule":
    case "Delivered":
    case "Verified":
    case "Passable":
      return "success";
    case "Delayed":
    case "Restricted":
    case "Pending Review":
    case "Maintenance":
      return "warning";
    case "Blocked":
    case "Rejected":
      return "danger";
    default:
      return "neutral";
  }
}

export function severityTone(severity: string): Tone {
  if (severity === "critical") return "danger";
  if (severity === "high" || severity === "warning" || severity === "moderate") return "warning";
  return "neutral";
}
