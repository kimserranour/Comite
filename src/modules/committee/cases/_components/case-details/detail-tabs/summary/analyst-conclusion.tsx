import { FileText } from "lucide-react";
import { useParams } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";

/**
 * Displays the analyst's conclusion for a committee case.
 * Only shown for non-credit-line cases; hidden for line credit cases.
 */
export function AnalystConclusion() {
  const { caseId } = useParams<{ caseId: string }>();

  // Fetches case detail to retrieve the analyst's conclusion text
  const {
    data: caseDetail,
    isLoading,
    isError,
  } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Error state: shows a red banner with an error message
  if (isError) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-md border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-600">
            Error al cargar la conclusión del analista.
          </p>
        </div>
      </div>
    );
  }

  // Loading state: renders skeleton placeholders matching the final layout
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-md border p-4">
          <div className="mb-2 flex items-center gap-2">
            <Skeleton className="h-5 w-5" />
            <Skeleton className="h-6 w-48" />
          </div>
          <Skeleton className="mb-4 h-4 w-64" />
          {/* Content area skeleton */}
          <div className="mt-4 rounded-md border bg-gray-50 p-4">
            <Skeleton className="mb-2 h-4 w-full" />
            <Skeleton className="mb-2 h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  // Hides the component entirely for line credit cases (they don't use analyst conclusions)
  if (caseDetail?.isLineCredit) {
    return null;
  }

  // Success state: displays the analyst's conclusion in a read-only card
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-md border p-5 shadow-sm">
        <div className="mb-2 flex items-center gap-2">
          <FileText className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Conclusión del Analista</h3>
        </div>
        <p className="text-muted-foreground text-xs">
          Resumen del análisis realizado desde Análisis, en modo solo lectura.
        </p>

        {/* Conclusion text area; capitalizes the first letter for presentation */}
        <div className="mt-4 rounded-md border bg-gray-50 p-4">
          {caseDetail?.analystConclusion ? (
            <p className="text-sm break-words">
              {caseDetail.analystConclusion.charAt(0).toUpperCase() +
                caseDetail.analystConclusion.slice(1)}
            </p>
          ) : (
            <p className="text-muted-foreground text-sm">Aún sin conclusión</p>
          )}
        </div>
      </div>
    </div>
  );
}
