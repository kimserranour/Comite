/**
 * Stands in for the Azure Blob SAS URL request (step 1 of the upload flow).
 *
 * There is no blob storage in this demo, so the "upload" resolves to a local
 * object URL and the rest of the flow proceeds unchanged.
 */
import { useMutation } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";

export interface GetCommitteeCaseUploadUrlParams {
  committeeCaseId: number;
  fileName: string;
}

export interface CommitteeCaseUploadUrl {
  uploadUrl: string;
  blobUrl: string;
  blobName: string;
}

const handleMutation = async ({
  fileName,
}: GetCommitteeCaseUploadUrlParams): Promise<CommitteeCaseUploadUrl> =>
  mockDelay(
    {
      uploadUrl: `https://example.invalid/demo/upload/${fileName}`,
      blobUrl: `https://example.invalid/demo/${fileName}`,
      blobName: fileName,
    },
    200
  );

export function useGetCommitteeCaseUploadUrl() {
  return useMutation({ mutationFn: handleMutation });
}
