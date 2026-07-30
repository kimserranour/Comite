import { useMutation } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";

/**
 * Stands in for the PUT that uploads a file to Azure Blob Storage.
 * There is no blob storage in this demo, so the upload just resolves.
 */
const handleMutation = async ({ file }: { sasUrl: string; file: File }) => {
  await mockDelay(null, 600);
  return { fileName: file.name, size: file.size };
};

export function useUpdateSasUrl() {
  const updateSasUrl = useMutation({
    mutationKey: ["sas-url", "update"],
    mutationFn: handleMutation,
  });

  return { updateSasUrl };
}
