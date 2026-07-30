import { RESOLUTION_BADGE_STYLES } from "@/modules/committee/_api/formatters";
import { useGetCaseDetail } from "@/modules/committee/cases/_components/case-details/_api/use-get-case-detail";
import { CaseConversationsTab } from "@/modules/committee/cases/_components/case-details/detail-tabs/conversations";
import { CaseDocumentsTab } from "@/modules/committee/cases/_components/case-details/detail-tabs/documents";
import { useSearchParams } from "@/hooks/use-search-params";

import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { cn } from "@/helpers/cn";
import { sleep } from "@/helpers/sleep";

import { CASE_REVIEW_ID_PARAM, CASE_REVIEW_OPEN_PARAM } from "../cases-tab";
import { SessionDictamenTab } from "./dictamen-tab";
import { SessionSummaryTab } from "./summary-tab";

/**
 * Right-side drawer for reviewing a case within a session.
 * Displays case details across four tabs: Resumen, Dictamen, Documentos, and Chat.
 * Controlled via URL search params (CASE_REVIEW_OPEN_PARAM, CASE_REVIEW_ID_PARAM, tab).
 */
export function CaseReviewDrawer() {
  const [searchParams, setSearchParams] = useSearchParams();

  const open = searchParams.get(CASE_REVIEW_OPEN_PARAM) === "true";
  const caseId = searchParams.get(CASE_REVIEW_ID_PARAM);
  const tab = searchParams.get("tab") || "resumen";

  const getCaseDetail = useGetCaseDetail({ caseId: Number(caseId) });

  /**
   * Closes the drawer by removing the open param.
   * Uses sleep(0.2) before clearing the case ID and tab to avoid flash of empty content
   * during the sheet close animation.
   */
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setSearchParams((prev) => {
        prev.delete(CASE_REVIEW_OPEN_PARAM);
        return prev;
      });

      sleep(0.2).then(() => {
        setSearchParams((prev) => {
          prev.delete(CASE_REVIEW_ID_PARAM);
          prev.delete("tab");
          return prev;
        });
      });
    }
  };

  /** Updates the active tab in URL params */
  const handleTabChange = (value: string) => {
    setSearchParams((prev) => {
      prev.set("tab", value);
      return prev;
    });
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="flex h-full w-full flex-col p-0 sm:max-w-2xl"
      >
        {/* Header: fixed with case folio, client name, and resolution badge */}
        <SheetHeader className="shrink-0 border-b px-6 pt-6 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <SheetTitle>Revisión del caso</SheetTitle>
              <SheetDescription>
                {getCaseDetail.isLoading
                  ? "Cargando datos del caso..."
                  : `${getCaseDetail.data?.folio} - ${getCaseDetail.data?.clientName}`}
              </SheetDescription>
            </div>
            {/* Resolution status badge */}
            {getCaseDetail.data?.resolutionStatus && (
              <Badge
                className={cn(
                  "mr-4 shrink-0 text-xs",
                  RESOLUTION_BADGE_STYLES[
                    getCaseDetail.data.resolutionStatus.id
                  ]
                )}
              >
                {getCaseDetail.data.resolutionStatus.name}
              </Badge>
            )}
          </div>
        </SheetHeader>

        {/* Tabs section: 4 tabs, content area fills remaining height */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Tabs
            className="flex h-full flex-col overflow-hidden"
            value={tab}
            onValueChange={handleTabChange}
          >
            {/* Tab list — only rendered once a case is selected */}
            {!!caseId && (
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="resumen">Resumen</TabsTrigger>
                <TabsTrigger value="dictamen">Dictamen</TabsTrigger>
                <TabsTrigger value="documentos">Documentos</TabsTrigger>
                <TabsTrigger value="chat">Chat</TabsTrigger>
              </TabsList>
            )}

            {/* Resumen tab: case info cards, dictamen status, quotes */}
            <TabsContent
              value="resumen"
              className="mt-0 h-full overflow-y-auto px-6 py-4"
            >
              <SessionSummaryTab />
            </TabsContent>

            {/* Dictamen tab: PDF viewer, signatories, witnesses */}
            <TabsContent
              value="dictamen"
              className="mt-0 h-full overflow-y-auto px-6 py-4"
            >
              <SessionDictamenTab />
            </TabsContent>

            {/* Documentos tab: attached case documents */}
            <TabsContent
              value="documentos"
              className="mt-0 h-full overflow-y-auto px-6 py-4"
            >
              <CaseDocumentsTab caseId={Number(caseId)} showHeader={false} />
            </TabsContent>

            {/* Chat tab: case conversations */}
            <TabsContent
              value="chat"
              className="mt-0 flex min-w-0 flex-1 flex-col overflow-hidden px-6 py-4"
            >
              <CaseConversationsTab
                caseId={Number(caseId)}
                showHeader={false}
              />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
