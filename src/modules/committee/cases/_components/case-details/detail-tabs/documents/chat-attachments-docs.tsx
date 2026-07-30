/**
 * Displays documents attached via the conversation chat.
 * Uses infinite scroll to load documents and shows a count badge.
 */
import { useEffect, useRef, useState } from "react";
import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useGetCommitteeCaseDocumentsInfinite } from "./_api/use-get-committee-case-documents-infinite";
import { DocumentCard } from "./document-card";
import { UploadDocumentDialog } from "./upload-document-dialog";

export interface CaseAttachmentsDocsProps {
  caseId: number;
  /** Whether to show the "Adjuntar documento" button (defaults to true) */
  showButton?: boolean;
}

export function ChatAttachmentsDocs({
  caseId: committeeCaseId,
  showButton = true,
}: CaseAttachmentsDocsProps) {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  // Fetch only documents attached via comments (byComment: true)
  const {
    data: chatDocumentsData,
    isLoading: isLoadingChatDocuments,
    isError: isErrorChatDocuments,
    hasNextPage: hasNextPageChatDocuments,
    isFetchingNextPage: isFetchingNextPageChatDocuments,
    fetchNextPage: fetchNextPageChatDocuments,
  } = useGetCommitteeCaseDocumentsInfinite({
    committeeCaseId,
    byComment: true,
  });

  // Flatten all pages into a single list of documents
  const chatDocuments =
    chatDocumentsData?.pages.flatMap((page) => page.documents) ?? [];
  const chatDocumentsCount = chatDocumentsData?.pages[0]?.total ?? 0;

  /** Sentinel element for IntersectionObserver to trigger infinite scroll */
  const chatSentinelRef = useRef<HTMLDivElement>(null);

  // Set up IntersectionObserver on the sentinel to load more documents when visible
  useEffect(() => {
    const sentinel = chatSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          hasNextPageChatDocuments &&
          !isFetchingNextPageChatDocuments
        ) {
          fetchNextPageChatDocuments();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [
    hasNextPageChatDocuments,
    isFetchingNextPageChatDocuments,
    fetchNextPageChatDocuments,
  ]);

  return (
    <>
      {/* Upload dialog for adding new chat attachments */}
      <UploadDocumentDialog
        open={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
      />

      {/* Header with title and count badge */}
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-sm font-medium">Adjuntos del chat</h4>
        <span className="bg-muted flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium">
          {chatDocumentsCount}
        </span>
      </div>

      {/* Loading state */}
      {isLoadingChatDocuments ? (
        <p className="text-muted-foreground py-4 text-sm">
          Cargando documentos...
        </p>
      ) : isErrorChatDocuments ? (
        <p className="text-destructive py-4 text-sm">
          Error al cargar documentos
        </p>
      ) : chatDocuments.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col rounded border border-dashed px-5 py-8">
          <p className="text-muted-foreground text-sm">
            Aún no se han compartido adjuntos desde la conversación.
          </p>
        </div>
      ) : (
        /* Documents list with infinite scroll */
        <div className="flex h-[200px] flex-col gap-3 overflow-y-auto">
          {chatDocuments.map((document) => (
            <DocumentCard
              key={document.committeeCaseDocumentId ?? document.documentId}
              document={document}
              committeeCaseId={committeeCaseId}
            />
          ))}
          {/* Invisible sentinel div at the bottom — triggers load more */}
          <div ref={chatSentinelRef} className="h-1 shrink-0" />
          {isFetchingNextPageChatDocuments && (
            <p className="text-muted-foreground shrink-0 py-2 text-center text-sm">
              Cargando más documentos...
            </p>
          )}
        </div>
      )}

      {/* Upload button */}
      {showButton && canWrite && (
        <div className="mt-4 border-t">
          <Button
            variant="outline"
            onClick={() => setUploadDialogOpen(true)}
            className="mt-4"
          >
            <Upload className="mr-2 h-4 w-4" />
            Adjuntar documento al caso
          </Button>
        </div>
      )}
    </>
  );
}
