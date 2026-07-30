import type { CommitteeCaseStatus } from "./types";

export const KPI_STATUS_ACCENT: Record<CommitteeCaseStatus, string> = {
  PENDING: "#eab308",
  SESION: "#3b82f6",
  RESOLUTION: "#FA7315",
  SIGNATURE: "#AD46FF",
  RESOLVED: "#22c55e",
  DELIVERED: "#64748b",
};

export const CASE_STATUS_LABELS: Record<CommitteeCaseStatus, string> = {
  PENDING: "Pendiente sesión",
  SESION: "En sesión",
  RESOLUTION: "Pend. dictamen",
  SIGNATURE: "En firma",
  RESOLVED: "Resueltos",
  DELIVERED: "Entregados",
};

export const STATUS_BADGE_STYLES: Record<number, string> = {
  // Pendiente de sesión
  1: "border-amber-200 bg-amber-100 text-amber-800 hover:bg-amber-200/80",
  // En sesión
  2: "border-sky-200 bg-sky-100 text-sky-800 hover:bg-sky-200/80",
  // Pendiente de dictamen
  3: "border-orange-200 bg-orange-100 text-orange-800 hover:bg-orange-200/80",
  // En firma
  4: "border-purple-200 bg-purple-200 text-purple-800 hover:bg-purple-200/80",
  // Resuelto
  5: "border-emerald-200 bg-emerald-200 text-emerald-800 hover:bg-emerald-200/80",
  // Entregado
  6: "border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-100/80",
};

export const RESOLUTION_BADGE_STYLES: Record<number, string> = {
  // Autorizado
  1: "border-green-200 bg-green-100 text-green-800 hover:bg-green-200/80",
  // No autorizado
  2: "border-orange-200 bg-orange-100 text-orange-800 hover:bg-orange-200/80",
  // Rechazado
  3: "border-red-200 bg-red-200 text-red-800 hover:bg-red-200/80",
  //Condicionado
  4: "border-blue-200 bg-blue-100 text-blue-800 hover:bg-blue-200/80",
  // Cancelado
  5: "border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200/80",
};

export const CASE_SIZE_LABEL: Record<string, string> = {
  MAYOR: "Mayor",
  MENOR: "Menor",
};

export const SIZE_SESSION_BADGE_STYLES: Record<string, string> = {
  Mayor: "border border-indigo-200 bg-indigo-100 text-indigo-800",
  Menor: "border border-slate-200 bg-slate-100 text-slate-800",
};

export const TABLE_HEADER_CLASS = "bg-[#151920] hover:bg-[#151920]";
export const TABLE_HEAD_CLASS = "font-semibold text-[#E0E0E0]";
