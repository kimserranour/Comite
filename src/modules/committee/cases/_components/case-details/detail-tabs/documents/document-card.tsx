/**
 * Displays a single document as a card with preview, download, and delete actions.
 * Shows document metadata: name, type badges, size, and uploader + date.
 */
import { useState } from "react";
import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { formatDate } from "@/helpers/formatters";
import { Download, Eye, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DocumentPreviewDialog } from "@/components/general/document-preview-dialog";

import { downloadFile } from "@/helpers/file-utils";

import { CommitteeDocument } from "./_api/types";
import { useDeleteCommitteeCaseDocument } from "./_api/use-delete-committee-case-document";
import { DeleteDocumentDialog } from "./delete-document-dialog";

interface DocumentCardProps {
  document: CommitteeDocument;
  committeeCaseId: number;
}

/** Shape of the preview dialog state */
interface PreviewDocument {
  name: string;
  url: string;
}

/** Formats file size from KB to MB or KB string */
function formatFileSize(sizeKb: number | null): string {
  if (sizeKb === null) return "N/A";
  if (sizeKb >= 1024) {
    return `${(sizeKb / 1024).toFixed(1)} MB`;
  }
  return `${sizeKb.toFixed(1)} KB`;
}

export function DocumentCard({ document, committeeCaseId }: DocumentCardProps) {
  const [previewDocument, setPreviewDocument] =
    useState<PreviewDocument | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const { mutate: deleteDocument, isPending: isDeleting } =
    useDeleteCommitteeCaseDocument();

  const { canDelete: canDeleteSessions } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canDelete: canDeleteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canDelete = canDeleteSessions && canDeleteCommittee;

  const uploadedByName = document.uploadedBy?.name ?? "Sistema";
  const committeeCaseDocumentId = document.committeeCaseDocumentId;

  const handleOpenPreview = (name: string, url: string) => {
    setPreviewDocument({ name, url });
  };

  const handleDownload = (blobUrl: string, fileName: string) => {
    void downloadFile(blobUrl, fileName);
  };

  /** Triggers the delete mutation; closes dialog on success */
  const handleDelete = () => {
    if (committeeCaseDocumentId === null) return;
    deleteDocument(
      {
        committeeCaseDocumentId,
        committeeCaseId,
      },
      {
        onSuccess: () => setDeleteConfirmOpen(false),
      }
    );
  };

  return (
    <>
      {/* Preview dialog */}
      {previewDocument && (
        <DocumentPreviewDialog
          title={previewDocument.name}
          fileUrl={previewDocument.url}
          open={!!previewDocument}
          onClose={() => setPreviewDocument(null)}
        />
      )}

      {/* Delete confirmation dialog */}
      <DeleteDocumentDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        fileName={document.fileName}
        onConfirm={handleDelete}
        isPending={isDeleting}
      />

      {/* Document card: metadata + action buttons */}
      <div className="mr-4 flex items-start gap-4 rounded-md border p-4">
        {/* Left side: filename, type badges, size, uploader+date */}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <h4 className="truncate text-sm font-medium">
              {document.fileName}
            </h4>
            {/* Source badge: Comité or Análisis */}
            <span className="rounded border px-1 text-xs">
              {document.committeeCaseDocumentId !== null
                ? "Comité"
                : document.documentId !== null
                  ? "Análisis"
                  : ""}
            </span>
            {/* Category badge */}
            <span className="rounded border px-1 text-xs">
              {document.label}
            </span>
          </div>
          <p className="text-muted-foreground text-xs">
            {document.extension} - {formatFileSize(document.fileSize)}
          </p>
          <p className="text-muted-foreground text-xs">
            {uploadedByName} - {formatDate(document.uploadDate)}
          </p>
        </div>

        {/* Right side: action buttons */}
        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleOpenPreview(document.fileName, document!.url!)}
          >
            <Eye className="h-5 w-5" />
            Ver
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDownload(document!.url!, document.fileName)}
          >
            <Download className="h-5 w-5" />
            Descargar
          </Button>
          {/* Delete button only shown for documents that belong to the committee case (not external) */}
          {committeeCaseDocumentId !== null && canDelete && (
            <Button
              variant="outline"
              size="icon"
              className="text-destructive hover:bg-destructive/10"
              onClick={() => setDeleteConfirmOpen(true)}
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
