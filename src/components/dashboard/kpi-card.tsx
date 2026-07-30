import { AlertTriangle } from "lucide-react";

import { cn } from "@/helpers/cn";

interface KpiCardProps {
  label: string;
  value: number | string;
  accent: string;
  warning?: boolean;
  description?: string;
}

export function KpiCard({
  label,
  value,
  accent,
  warning = false,
  description,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        "bg-card flex flex-col rounded-lg border p-3",
        warning && "border-destructive/50 bg-destructive/5"
      )}
    >
      <div className="flex items-start gap-2">
        <div
          className="w-1 shrink-0 self-stretch rounded-full"
          style={{ backgroundColor: accent }}
        />
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
            {label}
          </span>
          <div className="flex items-center gap-1">
            {warning && <AlertTriangle className="text-destructive size-3.5" />}
            <span className="text-card-foreground text-lg font-bold tracking-tight">
              {value}
            </span>
          </div>
          {description && (
            <span className="text-muted-foreground text-xs">{description}</span>
          )}
        </div>
      </div>
    </div>
  );
}
