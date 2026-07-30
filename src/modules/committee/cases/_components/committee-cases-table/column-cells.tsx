import {
  CASE_SIZE_LABEL,
  RESOLUTION_BADGE_STYLES,
  STATUS_BADGE_STYLES,
} from "@/modules/committee/_api/formatters";

import { Badge } from "@/components/ui/badge";

import { CommitteeCaseListItem } from "../../_api/types";

/** Base props for all column cell components */
interface CommitteeCaseCellProps {
  committeeCase: CommitteeCaseListItem;
}

/** Renders the case folio (unique identifier) */
export function CaseNumberCell({ committeeCase }: CommitteeCaseCellProps) {
  return (
    <span className="text-primary text-sm font-medium">
      {committeeCase.folio}
    </span>
  );
}

/** Renders the client name */
export function ClientGroupCell({ committeeCase }: CommitteeCaseCellProps) {
  return (
    <div className="flex flex-col">
      <span className="text-foreground text-sm font-medium">
        {committeeCase.clientName}
      </span>
    </div>
  );
}

/**
 * Renders the analysis type badge.
 * Green for credit line, cyan for "Ekatena" type, slate for others.
 */
export function TypeCell({ committeeCase }: CommitteeCaseCellProps) {
  return (
    <Badge
      className={
        committeeCase.isLineCredit
          ? "border border-green-200 bg-green-100 text-green-800 hover:bg-green-200/80"
          : committeeCase.analysisType === "Ekatena"
            ? "border border-cyan-200 bg-cyan-100 text-cyan-800 hover:bg-cyan-200/80"
            : "border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200/80"
      }
    >
      {committeeCase.isLineCredit
        ? "Línea de crédito"
        : committeeCase.analysisType}
    </Badge>
  );
}

/**
 * Renders the case size classification badge.
 * Indigo for "MAYOR", slate for others.
 * Shows "N/A" for credit line cases.
 */
export function SizeCell({ committeeCase }: CommitteeCaseCellProps) {
  return (
    <Badge
      className={
        committeeCase.classification === "MAYOR"
          ? "border border-indigo-200 bg-indigo-100 text-indigo-800 hover:bg-indigo-200/80"
          : "border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200/80"
      }
    >
      {committeeCase.isLineCredit
        ? "N/A"
        : CASE_SIZE_LABEL[committeeCase.classification]}
    </Badge>
  );
}

/** Renders the analyst name. Shows "N/A" for credit line cases. */
export function AnalystCell({ committeeCase }: CommitteeCaseCellProps) {
  return (
    <span className="text-muted-foreground text-sm">
      {committeeCase.isLineCredit ? "N/A" : committeeCase.analystName}
    </span>
  );
}

/**
 * Renders the dictamen status badge.
 * Falls back to "--" when no status is available.
 */
export function StatusCell({ committeeCase }: CommitteeCaseCellProps) {
  if (!committeeCase.dictamenStatus) {
    return <div className="text-center">--</div>;
  }
  const badgeClass = STATUS_BADGE_STYLES[committeeCase.dictamenStatus.id];
  return (
    <Badge className={`${badgeClass} text-center`}>
      {committeeCase.dictamenStatus?.name}
    </Badge>
  );
}

/**
 * Renders the resolution status badge.
 * Falls back to "--" when no resolution status is available.
 */
export function ResolutionCell({ committeeCase }: CommitteeCaseCellProps) {
  if (!committeeCase.resolutionStatus) {
    return <div className="text-center">--</div>;
  }
  const badgeClass = RESOLUTION_BADGE_STYLES[committeeCase.resolutionStatus.id];
  return (
    <Badge className={badgeClass}>{committeeCase.resolutionStatus.name}</Badge>
  );
}

/** Renders the assigned session name, or "Sin sesión" when none is assigned */
export function SesionCell({ committeeCase }: CommitteeCaseCellProps) {
  return (
    <span className="text-muted-foreground text-sm">
      {committeeCase.session ? committeeCase.session.name : "Sin sesión"}
    </span>
  );
}

/**
 * Renders the elapsed time since the case entered the committee.
 * Turns red when 3 or more days have passed (overdue threshold).
 */
export function TimeCell({ committeeCase }: CommitteeCaseCellProps) {
  const daysMatch = committeeCase.elapsedTime.match(/^(\d+)d/);
  const days = daysMatch ? Number(daysMatch[1]) : 0;
  const isOverdue = days >= 3;

  return (
    <span
      className={
        isOverdue ? "text-sm text-red-600" : "text-muted-foreground text-sm"
      }
    >
      {committeeCase.elapsedTime}
    </span>
  );
}

/**
 * Renders the signature progress as "signed / total".
 * Shows "--" when no signers are configured for the case.
 */
export function SignatureCell({ committeeCase }: CommitteeCaseCellProps) {
  if (committeeCase.totalSigners === 0) {
    return <div className="text-center">--</div>;
  }
  return (
    <span className="text-primary text-sm font-medium">
      {committeeCase.signedCount} / {committeeCase.totalSigners}
    </span>
  );
}
