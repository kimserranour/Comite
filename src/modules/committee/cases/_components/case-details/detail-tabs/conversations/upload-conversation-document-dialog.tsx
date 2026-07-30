/**
 * Dialog for uploading a document to attach to a committee case comment.
 */
import { useUpdateSasUrl } from "@/api/hooks/use-update-sas-url";
import { useGetCommitteeCaseUploadUrl } from "@/modules/committee/cases/_components/case-details/detail-tabs/documents/_api/use-get-committee-case-upload-url";

import { FileUploadDialog } from "@/components/general/file-upload-dialog";

import { sanitizeFileName } from "@/helpers/sanitize-file-name";

import { CreateCommitteeCommentParams } from "./_api/use-create-committee-comment";

interface UploadConversationDocumentDialogProps {
  open: boolean;
  onClose: () => void;
  /** ID of the committee case to attach the document to */
  committeeCaseId: number;
  /** Callback with the uploaded document metadata, ready to attach to a comment */
  onDocumentReady: (
    document: NonNullable<CreateCommitteeCommentParams["Document"]>
  ) => void;
}

export function UploadConversationDocumentDialog({
  open,
  onClose,
  committeeCaseId,
  onDocumentReady,
}: UploadConversationDocumentDialogProps) {
  const { mutateAsync: getUploadUrl } = useGetCommitteeCaseUploadUrl();
  const { updateSasUrl } = useUpdateSasUrl();

  /**
   * Executes the 3-step upload:
   * 1. Get SAS URL from backend
   * 2. PUT file to Azure Blob Storage
   * 3. Return blob URL + metadata to parent via onDocumentReady
   */
  const handleUpload = async (file: File) => {
    const cleanFileName = sanitizeFileName(file.name);
    // Step 1: request a time-limited SAS upload URL
    const { uploadUrl, blobUrl } = await getUploadUrl({
      committeeCaseId,
      fileName: cleanFileName,
    });
    // Step 2: upload the file directly to Azure Blob Storage
    await updateSasUrl.mutateAsync({ sasUrl: uploadUrl, file });
    // Step 3: pass the permanent blob URL back to the parent composer
    onDocumentReady({
      FileName: cleanFileName,
      Url: blobUrl,
      // API expects KB; convert from bytes
      FileSize: Math.round(file.size / 1024),
    });
  };

  return (
    <FileUploadDialog
      open={open}
      title="Adjuntar documento"
      description="Documento del caso"
      onUpload={handleUpload}
      onClose={onClose}
    />
  );
}
