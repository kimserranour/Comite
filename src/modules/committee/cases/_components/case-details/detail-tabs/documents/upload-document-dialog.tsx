/**
 * Dialog for uploading a document to a committee case.
 */
import { useUpdateSasUrl } from "@/api/hooks/use-update-sas-url";
import { useGetCommitteeCaseUploadUrl } from "@/modules/committee/cases/_components/case-details/detail-tabs/documents/_api/use-get-committee-case-upload-url";
import { useParams } from "next/navigation";

import { FileUploadDialog } from "@/components/general/file-upload-dialog";

import { sanitizeFileName } from "@/helpers/sanitize-file-name";

import { useCreateCommitteeCaseDocument } from "./_api/use-create-committee-case-document";

interface UploadDocumentDialogProps {
  open: boolean;
  onClose: () => void;
}

export function UploadDocumentDialog({
  open,
  onClose,
}: UploadDocumentDialogProps) {
  const { caseId } = useParams<{ caseId: string }>();
  const committeeCaseId = Number(caseId);

  const { mutateAsync: getUploadUrl } = useGetCommitteeCaseUploadUrl();
  const { updateSasUrl } = useUpdateSasUrl();
  const { mutateAsync: registerFile } =
    useCreateCommitteeCaseDocument(committeeCaseId);

  /**
   * Full 3-step upload:
   * 1. Request SAS URL from backend
   * 2. PUT file to Azure Blob Storage
   * 3. Register blob URL with the committee case
   */
  const handleUpload = async (file: File) => {
    const cleanFileName = sanitizeFileName(file.name);
    // Step 1: get time-limited SAS upload URL
    const { uploadUrl, blobUrl } = await getUploadUrl({
      committeeCaseId,
      fileName: cleanFileName,
    });
    // Step 2: upload file directly to Azure Blob Storage
    await updateSasUrl.mutateAsync({ sasUrl: uploadUrl, file });
    // Step 3: register the blob with the committee case in the backend
    await registerFile({
      committeeCaseId,
      blobUrl,
      blobName: cleanFileName,
      fileSizeBytes: file.size,
    });
  };

  return (
    <FileUploadDialog
      open={open}
      title="Cargar documento"
      description="Documento del caso"
      onUpload={handleUpload}
      onClose={onClose}
    />
  );
}
