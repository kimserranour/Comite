/**
 * Renders a single comment as a message card in the conversation tab.
 * Displays author, timestamp, comment text, and an optional attached document
 * with preview and download actions.
 */
import { useState } from "react";
import dayjs from "dayjs";
import { DownloadIcon, EyeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatBytes } from "@/components/ui/file-upload/use-file-upload";
import { DocumentPreviewDialog } from "@/components/general/document-preview-dialog";

import { downloadFile } from "@/helpers/file-utils";

import { CommitteeComment } from "./_api/types";

interface MessageCardProps {
  /** The committee comment to display */
  message: CommitteeComment;
}

/** State shape for the document preview dialog */
interface PreviewDocument {
  name: string;
  url: string;
}

export function MessageCard({ message }: MessageCardProps) {
  const [previewDocument, setPreviewDocument] =
    useState<PreviewDocument | null>(null);

  const handleOpenPreview = (name: string, url: string) => {
    setPreviewDocument({ name, url });
  };

  const handleDownload = (blobUrl: string, fileName: string) => {
    void downloadFile(blobUrl, fileName);
  };

  return (
    <>
      {/* Document preview modal — shown when previewDocument is set */}
      {previewDocument && (
        <DocumentPreviewDialog
          title={previewDocument.name}
          fileUrl={previewDocument.url}
          open={!!previewDocument}
          onClose={() => setPreviewDocument(null)}
        />
      )}

      {/* Message card container */}
      <div className="flex flex-col gap-1 rounded-lg border p-4">
        {/* Author header: name, role, and timestamp */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{message.author.name}</span>
            <span className="text-muted-foreground text-xs">
              {message.role ?? "Sin rol"} ·{" "}
              {dayjs(message.createdAt).format("DD/MM/YYYY HH:mm")}
            </span>
          </div>
        </div>

        {/* Comment body */}
        <p className="text-sm">{message.comment}</p>

        {/* Attached document section — only rendered when a document is present */}
        {message.document && (
          <div className="mt-2 flex min-w-0 items-center gap-3 rounded-md border p-3">
            {/* Document info: filename and size */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">
                {message.document.fileName}
              </p>
              <p className="text-muted-foreground text-xs">
                {message.document.extension}·{" "}
                {formatBytes(message.document.fileSize * 1024)}
              </p>
            </div>

            {/* Action buttons: preview and download */}
            <div className="flex shrink-0 items-center gap-1">
              <Button
                variant="outline"
                onClick={() =>
                  handleOpenPreview(
                    message.document!.fileName!,
                    message.document!.url!
                  )
                }
              >
                Ver
                <EyeIcon className="size-4" />
              </Button>

              <Button
                variant="outline"
                onClick={() =>
                  handleDownload(
                    message.document!.url!,
                    message.document!.fileName!
                  )
                }
              >
                Descargar
                <DownloadIcon className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
