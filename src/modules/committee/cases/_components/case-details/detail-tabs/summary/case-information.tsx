import {
  formatCurrency,
  formatDate,
} from "@/helpers/formatters";
import { CASE_SIZE_LABEL } from "@/modules/committee/_api/formatters";
import { Info } from "lucide-react";
import { useParams } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";

/** Props for the Field sub-component */
interface FieldProps {
  label: string;
  value: string | number | null | undefined;
  /** When true, the value is formatted as currency */
  isCurrency?: boolean;
}

/**
 * Renders a single label-value pair.
 * Displays "—" when value is null or undefined.
 */
function Field({ label, value, isCurrency }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-muted-foreground text-xs">{label}</span>
      <span className="text-sm font-medium">
        {value == null
          ? "—"
          : isCurrency
            ? formatCurrency(value as number)
            : value}
      </span>
    </div>
  );
}

/**
 * Displays core case information for a committee case.
 * Fields adapt based on whether the case is a credit line or a standard case.
 */
export function CaseInformation() {
  const { caseId } = useParams<{ caseId: string }>();

  const {
    data: caseDetail,
    isLoading,
    isError,
  } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Loading state: skeleton placeholders for the full grid layout
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-md border p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Skeleton className="h-5 w-5" />
            <Skeleton className="h-6 w-48" />
          </div>
          {/* 3-column grid of field skeletons */}
          <div className="grid grid-cols-3 gap-x-8 gap-y-4">
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-40" />
            </div>
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-36" />
            </div>
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="flex flex-col gap-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
            {/* Full-width row for session assignment */}
            <div className="col-span-3 flex flex-col gap-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state: error banner
  if (isError || !caseDetail) {
    return (
      <AlertBanner
        variant="error"
        message="Error al cargar la información del caso."
      />
    );
  }

  // Whether the case has been assigned to a committee session
  const hasSession = caseDetail.session != null;

  // Success state: adapts field labels based on case type (credit line vs. standard)
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-md border p-5 shadow-sm">
        {/* Header: title changes based on case type */}
        <div className="mb-4 flex items-center gap-2">
          <Info className="h-5 w-5" />
          <h3 className="text-lg font-semibold">
            {caseDetail.isLineCredit
              ? "Información de Crédito"
              : "Información del Caso"}{" "}
          </h3>
        </div>

        {/* 3-column grid of case fields; some fields are hidden for credit line cases */}
        <div className="grid grid-cols-3 gap-x-8 gap-y-4">
          {/* Column 1 */}
          <Field label="ID del caso" value={caseDetail.folio} />
          <Field label="Cliente" value={caseDetail.clientName} />

          {/* Column 2 — additional fields hidden for credit line cases */}
          {!caseDetail.isLineCredit && (
            <Field label="Tipo de análisis" value={caseDetail.analysisType} />
          )}

          <Field
            label={
              caseDetail.isLineCredit ? "Monto línea de crédito" : "Lista c/IVA"
            }
            value={caseDetail.totalAmount}
            isCurrency
          />

          {!caseDetail.isLineCredit && (
            <Field
              label="A financiar c/IVA"
              value={caseDetail.financingValue}
              isCurrency
            />
          )}

          {/* Column 3 */}
          {!caseDetail.isLineCredit && (
            <Field
              label="Clasificación"
              value={CASE_SIZE_LABEL[caseDetail.classification]}
            />
          )}

          <Field
            label="Fecha de ingreso a comité"
            value={formatDate(caseDetail.committeeEntryDate)}
          />

          {!caseDetail.isLineCredit && (
            <Field label="Analista" value={caseDetail.analystName} />
          )}

          {/* Session assignment — spans full width */}
          <div>
            <Field
              label="Sesión asignada"
              value={hasSession ? `${caseDetail.session?.name}` : "Sin sesión"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
