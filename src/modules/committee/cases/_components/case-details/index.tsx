import { useSearchParams } from "@/hooks/use-search-params";
import { useParams } from "next/navigation";

import { CASE_DETAIL_TAB_PARAM } from "./_api/types";
import { useGetCaseDetail } from "./_api/use-get-case-detail";
import { CaseDetailContent } from "./case-detail-content";
import { CaseDetailTabs } from "./case-detail-tabs";
import { CaseDetailsSkeleton } from "./case-details-skeleton";

// Fetches case detail by ID from URL params and renders the full case view
// Shows skeleton while loading, error state on failure, or the full content + tabs when loaded
export function CaseDetailsPage() {
  const { caseId } = useParams<{ caseId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    data: caseDetail,
    isLoading,
    isError,
  } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  const currentTab = searchParams.get(CASE_DETAIL_TAB_PARAM) || "resumen";

  const handleTabChange = (newTab: string) => {
    setSearchParams((prev) => {
      prev.set(CASE_DETAIL_TAB_PARAM, newTab);
      return prev;
    });
  };

  return (
    <>
      {/* Loading state: skeleton matching the content layout */}
      {isLoading && <CaseDetailsSkeleton />}

      {/* Error state: shown when the fetch fails */}
      {isError && (
        <div className="flex h-64 items-center justify-center">
          <p className="text-muted-foreground text-sm">
            No fue posible cargar el caso.
          </p>
        </div>
      )}

      {/* Success state: header content with KPIs */}
      {caseDetail && <CaseDetailContent caseDetail={caseDetail} />}

      {/* Tabs section shown below the header once data is available */}
      {caseDetail && (
        <CaseDetailTabs value={currentTab} onValueChange={handleTabChange} />
      )}
    </>
  );
}
