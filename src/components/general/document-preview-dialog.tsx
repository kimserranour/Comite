import { ExternalLinkIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DocumentPreviewDialogProps {
  title: string;
  fileUrl: string;
  open: boolean;
  onClose: () => void;
}

export function DocumentPreviewDialog({
  title,
  fileUrl,
  open,
  onClose,
}: DocumentPreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="flex h-[85vh] max-w-3xl flex-col gap-0 p-0">
        <DialogHeader className="shrink-0 border-b px-6 py-4">
          <div className="flex items-center justify-between pr-6">
            <DialogTitle className="truncate">{title}</DialogTitle>
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5"
              >
                <ExternalLinkIcon className="size-3.5" />
                Abrir en pestaña
              </Button>
            </a>
          </div>
        </DialogHeader>
        <div className="flex-1 overflow-hidden">
          <iframe
            src={fileUrl}
            className="h-full w-full border-0"
            title={title}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
