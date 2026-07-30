import { Badge } from "@/components/ui/badge";

interface SessionSummaryProps {
  sessionTypeLabel?: string;
  classification?: boolean;
  casesCount?: number;
  participantsCount?: number;
}

export function SessionSummary({
  sessionTypeLabel,
  classification,
  casesCount = 0,
  participantsCount = 0,
}: SessionSummaryProps) {
  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-lg border bg-white p-4">
      <h3 className="text-lg font-semibold">Resumen</h3>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-xs font-medium">
            Tipo
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm">{sessionTypeLabel || "—"}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-xs font-medium">
            Clasificación
          </span>
          <Badge
            className={
              classification === true
                ? "border border-indigo-200 bg-indigo-100 text-indigo-800 hover:bg-indigo-200/80"
                : classification === false
                  ? "border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200/80"
                  : "text-muted-foreground border border-slate-200 bg-slate-50"
            }
          >
            {classification === undefined
              ? "--"
              : classification
                ? "Mayor"
                : "Menor"}
          </Badge>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-xs font-medium">
            Casos
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm">{casesCount}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-xs font-medium">
            Participantes
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm">{participantsCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
