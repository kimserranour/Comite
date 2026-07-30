import { useRef, useState } from "react";
import {
  CheckCircle2Icon,
  FileTextIcon,
  Loader2Icon,
  UploadIcon,
  XCircleIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface FileUploadDialogProps {
  open: boolean;
  title: string;
  description?: string;
  accept?: string;
  onUpload: (file: File) => Promise<void>;
  onClose: () => void;
}

type UploadStep = "select" | "uploading" | "done";

export function FileUploadDialog({
  open,
  title,
  description,
  accept,
  onUpload,
  onClose,
}: FileUploadDialogProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [step, setStep] = useState<UploadStep>("select");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setSelectedFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setSelectedFile(file);
  };

  const handleClose = () => {
    setSelectedFile(null);
    setStep("select");
    setUploadError(null);
    onClose();
  };

  const handleConfirm = async () => {
    if (!selectedFile) return;

    setStep("uploading");
    setUploadError(null);

    try {
      await onUpload(selectedFile);
      setStep("done");
      setTimeout(handleClose, 1200);
    } catch {
      setUploadError("No fue posible cargar el archivo. Intenta de nuevo.");
      setStep("select");
    }
  };

  const isUploading = step === "uploading";
  const isDone = step === "done";

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="pr-6">
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        {isDone ? (
          <div className="flex flex-col items-center gap-3 py-6">
            <CheckCircle2Icon className="h-10 w-10 text-emerald-500" />
            <p className="text-foreground text-sm font-medium">
              Documento cargado correctamente
            </p>
          </div>
        ) : (
          <>
            {!selectedFile && (
              <div
                className={`rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                  isDragOver ? "border-sky-500 bg-sky-50" : "border-border"
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
              >
                <UploadIcon className="text-muted-foreground/40 mx-auto h-8 w-8" />
                <p className="text-muted-foreground mt-2 text-sm">
                  Arrastra el archivo aquí o haz clic para seleccionar
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Seleccionar archivo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={accept}
                  className="hidden"
                  onChange={handleFileSelect}
                />
              </div>
            )}

            {selectedFile && (
              <div className="border-border flex min-w-0 items-center gap-3 rounded-md border px-4 py-3">
                <FileTextIcon className="text-muted-foreground h-4 w-4 shrink-0" />
                <span className="text-foreground min-w-0 flex-1 truncate text-sm font-medium">
                  {selectedFile.name}
                </span>
                {!isUploading && (
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="text-muted-foreground hover:text-foreground shrink-0"
                  >
                    <XCircleIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            {isUploading && (
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <Loader2Icon className="h-4 w-4 animate-spin" />
                Cargando documento...
              </div>
            )}

            {uploadError && (
              <p className="text-destructive text-sm">{uploadError}</p>
            )}
          </>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isUploading}
          >
            {isDone ? "Cerrar" : "Cancelar"}
          </Button>
          {!isDone && selectedFile && (
            <Button
              type="button"
              onClick={handleConfirm}
              disabled={isUploading}
              className="bg-sky-600 text-white hover:bg-sky-700"
            >
              {isUploading ? (
                <>
                  <Loader2Icon className="h-4 w-4 animate-spin" />
                  Cargando...
                </>
              ) : (
                "Confirmar carga"
              )}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
