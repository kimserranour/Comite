import { formatCurrency } from "@/helpers/formatters";

import { KpiCard } from "@/components/dashboard/kpi-card";
import { PageHeader } from "@/components/dashboard/page-header";

import {
  CASES_LOG_STATUS_LABELS,
  KPI_STATUS_CASES_LOG,
} from "./_api/formatters";
import { useGetCommitteeCaseStatistics } from "./_api/use-get-committee-case-statistics";
import { CommitteeCasesLogTable } from "./_components/committee-cases-log-table";

/**
 * Historical cases log page (read-only).
 * Displays resolved and delivered committee cases with summary KPIs and a filterable table.
 */
export function CommitteeCasesLog() {
  const { data } = useGetCommitteeCaseStatistics();

  return (
    <div className="flex h-full flex-col gap-5 p-6">
      {/* Page header: read-only notice and export action */}
      <PageHeader
        title="Historico de casos"
        description="Solo lectura. Aqui se consultan expedientes cerrados o entregados a Mesa de Control."
      />

      {/* KPI row: total historical cases, total amount, and delivered count */}
      <div className="grid grid-cols-3 gap-3">
        {/* Total number of historical cases */}
        <KpiCard
          label={CASES_LOG_STATUS_LABELS["CASES"]}
          value={data?.count ?? 0}
          accent={KPI_STATUS_CASES_LOG["CASES"]}
        />
        {/* Total financing amount across all historical cases */}
        <KpiCard
          label={CASES_LOG_STATUS_LABELS["TOTAL"]}
          value={formatCurrency(data?.totalAmount ?? 0)}
          accent={KPI_STATUS_CASES_LOG["TOTAL"]}
        />

        <KpiCard
          label={CASES_LOG_STATUS_LABELS["TOTALCREDITLINE"]}
          value={formatCurrency(data?.lineCreditTotalAmount ?? 0)}
          accent={KPI_STATUS_CASES_LOG["TOTALCREDITLINE"]}
        />
      </div>

      {/* Historical cases table with resolution status segmentation */}
      <CommitteeCasesLogTable />
    </div>
  );
}
