import { formatCurrency } from "@/helpers/formatters";
import { CASE_SIZE_LABEL } from "@/modules/committee/_api/formatters";
import { useGetCaseDetail } from "@/modules/committee/cases/_components/case-details/_api/use-get-case-detail";
import { CreditCard } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

/** Reusable label-value card with an optional icon */
function InfoCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon?: typeof CreditCard;
}) {
  return (
    <div className="bg-card flex flex-col gap-1 rounded-lg border p-3">
      <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
        {Icon && <Icon className="h-3 w-3 shrink-0" />}
        {label}
      </span>
      <span className="text-card-foreground text-sm font-medium">{value}</span>
    </div>
  );
}

/**
 * Displays key case information cards for the session summary tab.
 * Shows client, group, classification, analysis type, amounts, and credit line.
 */
export function InfoCards() {
  const [searchParams] = useSearchParams();
  const caseId = searchParams.get("id");
  const { data: caseDetail, isLoading } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Loading skeleton: 6 placeholder cards
  if (isLoading || !caseDetail) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-muted/30 skeleton h-20 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Primary info: 2-column grid */}
      <div className="grid grid-cols-2 gap-3">
        <InfoCard label="Cliente" value={caseDetail.clientName} />
        {/* Group vs. Individual indicator */}
        <InfoCard
          label="Grupo"
          value={caseDetail.scope === "Grupo" ? "Sí" : "Individual"}
        />

        {/* Classification and analysis type — hidden for credit line cases */}
        {!caseDetail.isLineCredit && (
          <>
            <InfoCard
              label="Clasificación"
              value={
                CASE_SIZE_LABEL[caseDetail.classification] ??
                caseDetail.classification
              }
            />
            <InfoCard
              label="Tipo de análisis"
              value={caseDetail.analysisType}
            />
          </>
        )}

        {/* Financial amounts */}
        <InfoCard
          label="Lista c/IVA"
          value={formatCurrency(caseDetail.totalAmount)}
        />
        <InfoCard
          label="A financiar c/IVA"
          value={formatCurrency(caseDetail.financingValue)}
        />
      </div>

      {/* Credit line info — shown for non-credit-line cases */}
      {!caseDetail.isLineCredit && (
        <div className="flex flex-col gap-1">
          <InfoCard
            label="Línea de crédito"
            icon={CreditCard}
            value={caseDetail.lineCreditFolio ?? "Sin línea"}
          />
        </div>
      )}
    </div>
  );
}
