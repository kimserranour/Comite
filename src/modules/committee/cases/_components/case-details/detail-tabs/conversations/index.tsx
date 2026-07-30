/**
 * Conversation tab for a committee case.
 * Displays a scrollable list of comments with infinite scroll pagination,
 * and a composer input at the bottom with optional file attachment.
 */
import { useEffect, useRef, useState } from "react";
import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { MessageSquare, PaperclipIcon, SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  CreateCommitteeCommentParams,
  useCreateCommitteeComment,
} from "./_api/use-create-committee-comment";
import { useGetCommitteeCaseCommentsInfinite } from "./_api/use-get-committee-comments-infinite";
import { MessageCard } from "./message-card";
import { UploadConversationDocumentDialog } from "./upload-conversation-document-dialog";

export interface CaseConversationsTabProps {
  /** ID of the committee case to load comments for */
  caseId: number;
  /** Whether to show the header section (defaults to true) */
  showHeader?: boolean;
}

export function CaseConversationsTab({
  caseId: committeeCaseId,
  showHeader = true,
}: CaseConversationsTabProps) {
  const [inputValue, setInputValue] = useState("");
  /** Pending document to attach to the next comment */
  const [pendingDocument, setPendingDocument] =
    useState<CreateCommitteeCommentParams["Document"]>(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const createComment = useCreateCommitteeComment();

  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetCommitteeCaseCommentsInfinite({
    committeeCaseId,
  });

  const { canWrite: canWriteCases } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteCases && canWriteCommittee;

  // Flatten all pages into a single list of comments
  const allComments = data?.pages.flatMap((page) => page.comments) ?? [];
  const totalCount = data?.pages[0]?.total ?? 0;

  /** Sentinel element for IntersectionObserver to trigger infinite scroll */
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Set up IntersectionObserver on the sentinel to load more comments when visible
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleRemoveAttachment = () => {
    setPendingDocument(null);
  };

  /** Publishes the comment via mutation and resets the input fields */
  const handlePublish = async () => {
    if (!inputValue.trim() && !pendingDocument) return;
    await createComment.mutateAsync({
      CommitteeCaseId: committeeCaseId,
      Comment: inputValue.trim(),
      Document: pendingDocument,
    });

    setInputValue("");
    setPendingDocument(null);
  };

  /** Submits on Enter (unless Shift is held); prevents newlines in single-line input */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handlePublish();
    }
  };

  return (
    <>
      <div
        className={
          showHeader
            ? "flex h-full flex-col rounded-md border"
            : "flex h-full flex-col"
        }
      >
        {/* Optional header with title and comment count badge */}
        {showHeader && (
          <div className="border-b px-6 pt-4 pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <MessageSquare className="size-4" />
                Chat del caso
              </div>
              {totalCount > 0 && (
                <span className="bg-muted flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium">
                  {totalCount}
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-sm">
              Conversacion ejecutiva del caso, con adjuntos y trazabilidad.
            </p>
          </div>
        )}

        {/* Scrollable messages area + composer footer */}
        <div className={`flex flex-1 flex-col gap-4 overflow-hidden`}>
          <ScrollArea
            className={`px-6 py-4 ${!showHeader ? "min-h-0 flex-1" : "h-[200px]"}`}
          >
            {isLoading ? (
              <p className="text-muted-foreground py-4 text-sm">
                Cargando mensajes...
              </p>
            ) : isError ? (
              <p className="text-destructive py-4 text-sm">
                Error al cargar mensajes
              </p>
            ) : allComments.length === 0 ? (
              <div className="flex items-center justify-center">
                <div className="text-muted-foreground w-full rounded-lg border-2 border-dashed p-8 text-center text-sm">
                  Aún no hay mensajes en este caso.
                </div>
              </div>
            ) : (
              <div
                className={`flex flex-col gap-3 ${
                  showHeader ? "h-[200px]" : "h-full flex-1 overflow-y-auto"
                }`}
              >
                {allComments.map((comment) => (
                  <MessageCard
                    key={comment.committeeCaseCommentId}
                    message={comment}
                  />
                ))}
                {/* Invisible sentinel div at the bottom — IntersectionObserver triggers load more */}
                <div ref={sentinelRef} className="h-1 shrink-0" />
                {isFetchingNextPage && (
                  <p className="text-muted-foreground shrink-0 py-2 text-center text-sm">
                    Cargando más mensajes...
                  </p>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Composer footer with input, attachment preview, and action buttons */}
          {canWrite && (
            <div className="border-t px-6 py-4">
              <Input
                placeholder="Escribe comentario o adjuntar evidencia del caso ..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1"
              />

              {/* Shows the pending attachment name with a remove button */}
              {pendingDocument && (
                <div className="mt-2 flex w-fit items-center rounded-full border">
                  <p className="ml-2 truncate text-xs">
                    {pendingDocument.FileName}
                  </p>

                  <Button variant="ghost" onClick={handleRemoveAttachment}>
                    x
                  </Button>
                </div>
              )}
              <div className="mt-4 flex justify-between">
                {/* Attach file button — opens document upload dialog */}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setUploadDialogOpen(true)}
                  disabled={createComment.isPending}
                >
                  Adjuntar
                  <PaperclipIcon className="size-4" />
                </Button>

                {/* Publish comment button */}
                <Button
                  type="button"
                  onClick={handlePublish}
                  disabled={createComment.isPending}
                >
                  Publicar mensaje
                  <SendIcon className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dialog for uploading a document to attach to a comment */}
      <UploadConversationDocumentDialog
        open={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
        committeeCaseId={committeeCaseId}
        onDocumentReady={setPendingDocument}
      />
    </>
  );
}
