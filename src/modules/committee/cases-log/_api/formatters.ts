import { CommitteeCaseLogStatus, SegmentType } from "./types";

/** Spanish labels for the cases log KPI tabs */
export const CASES_LOG_STATUS_LABELS: Record<CommitteeCaseLogStatus, string> = {
  CASES: "Casos historicos",
  TOTAL: "Monto total",
  TOTALCREDITLINE: "Monto total de línea de crédito",
};

/** Accent hex colors for each KPI status tab */
export const KPI_STATUS_CASES_LOG: Record<CommitteeCaseLogStatus, string> = {
  CASES: "#eab308",
  TOTAL: "#3b82f6",
  TOTALCREDITLINE: "#22c55e",
};

/** Maps resolution outcome strings to their corresponding Tailwind badge classes */
export const resolutionStyles: Record<string, string> = {
  Autorizado: "bg-green-100 text-green-800 border-green-200",
  "No autorizado": "bg-red-100 text-red-800 border-red-200",
  Rechazado: "bg-red-100 text-red-800 border-red-200",
  Condicionado: "bg-blue-100 text-blue-800 border-blue-200",
  Cancelado: "bg-orange-100 text-orange-800 border-orange-200",
};

/**
 * Segment filter options for the cases log table.
 * Each entry maps a segment key to a human-readable label and the resolution status ID used for filtering.
 */
export const RESOLUTION_SEGMENTS: {
  key: SegmentType;
  label: string;
  resolutionStatusId: number | null;
}[] = [
  { key: "all", label: "Todos", resolutionStatusId: null },
  { key: 1, label: "Autorizados", resolutionStatusId: 1 },
  { key: 2, label: "No autorizados", resolutionStatusId: 2 },
  { key: 3, label: "Rechazados", resolutionStatusId: 3 },
  { key: 4, label: "Condicionados", resolutionStatusId: 4 },
  { key: 5, label: "Cancelados", resolutionStatusId: 5 },
];
