/**
 * Documents tab for a committee case.
 * Displays two sections:
 * 1. Case documents (Expediente) with infinite scroll
 * 2. Chat attachments via ChatAttachmentsDocs
 */
import { useEffect, useRef } from "react";
import { FileText } from "lucide-react";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";
import { EkatenaAccess } from "../../ekatena-access";
import { useGetCommitteeCaseDocumentsInfinite } from "./_api/use-get-committee-case-documents-infinite";
import { ChatAttachmentsDocs } from "./chat-attachments-docs";
import { DocumentCard } from "./document-card";

export interface CaseDocumentsTabProps {
  caseId: number;
  /** Whether to show the header and title (defaults to true) */
  showHeader?: boolean;
}

export function CaseDocumentsTab({
  caseId: committeeCaseId,
  showHeader = true,
}: CaseDocumentsTabProps) {
  // Fetch case detail to determine if this is an Ekatena case
  const { data: caseDetail } = useGetCaseDetail({
    caseId: committeeCaseId || 0,
  });
  const isEkatena = caseDetail?.analysisType === "Ekatena";

  // Fetch only direct case documents (byComment: false) with infinite scroll
  const {
    data: caseDocumentsData,
    isLoading: isLoadingCaseDocuments,
    isError: isErrorCaseDocuments,
    hasNextPage: hasNextPageCaseDocuments,
    isFetchingNextPage: isFetchingNextPageCaseDocuments,
    fetchNextPage: fetchNextPageCaseDocuments,
  } = useGetCommitteeCaseDocumentsInfinite({
    committeeCaseId,
    byComment: false,
  });

  // Flatten all pages into a single array
  const caseDocuments =
    caseDocumentsData?.pages.flatMap((page) => page.documents) ?? [];
  const caseDocumentsCount = caseDocumentsData?.pages[0]?.total ?? 0;

  /** Sentinel element for IntersectionObserver to trigger infinite scroll */
  const caseSentinelRef = useRef<HTMLDivElement>(null);

  // Set up IntersectionObserver on the sentinel to load more documents when visible
  useEffect(() => {
    const sentinel = caseSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          hasNextPageCaseDocuments &&
          !isFetchingNextPageCaseDocuments
        ) {
          fetchNextPageCaseDocuments();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [
    hasNextPageCaseDocuments,
    isFetchingNextPageCaseDocuments,
    fetchNextPageCaseDocuments,
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className={showHeader ? "rounded-md border p-5 shadow-sm" : ""}>
        {/* Optional header with title and description */}
        {showHeader && (
          <div className="mb-2 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            <h3 className="text-lg font-semibold">Documentos del caso</h3>
          </div>
        )}

        <p className="text-muted-foreground mb-4 text-xs">
          Expediente proveniente de Analisis, documentos de Ekatena y adjuntos
          compartidos en el chat.
        </p>

        {/* Ekatena access card — only shown for Ekatena case type */}
        {isEkatena && <EkatenaAccess />}

        <div className="bg-border my-4 h-px w-full" />

        {/* Expediente section header with count badge */}
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-sm font-medium">Expediente del caso</h4>
          <span className="bg-muted flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium">
            {caseDocumentsCount}
          </span>
        </div>

        {isLoadingCaseDocuments ? (
          <p className="text-muted-foreground py-4 text-sm">
            Cargando documentos...
          </p>
        ) : isErrorCaseDocuments ? (
          <p className="text-destructive py-4 text-sm">
            Error al cargar documentos
          </p>
        ) : caseDocuments.length === 0 ? (
          <p className="text-muted-foreground py-4 text-sm">Sin documentos</p>
        ) : (
          /* Documents list with infinite scroll */
          <div className="flex h-[200px] flex-col gap-3 overflow-y-auto">
            {caseDocuments.map((document) => (
              <DocumentCard
                key={document.committeeCaseDocumentId ?? document.documentId}
                document={document}
                committeeCaseId={committeeCaseId}
              />
            ))}
            {/* Invisible sentinel div at the bottom — triggers load more */}
            <div ref={caseSentinelRef} className="h-1 shrink-0" />
            {isFetchingNextPageCaseDocuments && (
              <p className="text-muted-foreground shrink-0 py-2 text-center text-sm">
                Cargando más documentos...
              </p>
            )}
          </div>
        )}
        {/* Chat Attachments Section */}
        <div className="mt-6">
          <ChatAttachmentsDocs
            showButton={showHeader}
            caseId={committeeCaseId}
          />
        </div>
      </div>
    </div>
  );
}
