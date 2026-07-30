import { useParams } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCommitteeCaseSigners } from "./_api/use-get-case-signers";

/**
 * Displays the overall signing progress for a committee case.
 * Shows a progress bar of signed vs. required signers and an informational note
 * about external signers and manual signature registration.
 */
export function SignatureStates() {
  const { caseId } = useParams<{ caseId: string }>();

  // Fetches signer counts to derive the progress percentage
  const { data: signers } = useGetCommitteeCaseSigners({
    committeCaseId: caseId || "",
  });

  // Calculates the signing progress percentage
  // Defaults to 0 if no data, and caps at 100% to handle edge cases
  const signedCount = signers?.signed || 0;
  const totalCount = signers?.mustSign || 1;
  const progressPercentage = Math.min((signedCount / totalCount) * 100, 100);

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Estado de firmas</CardTitle>
        <CardDescription>
          Progreso visible para firmantes internos, externos y testigos.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Signed count label: "X of Y" */}
        <span className="text-sm font-medium">
          Firmantes: {signedCount} de {signers?.mustSign || 0}
        </span>

        {/* Progress bar showing percentage of signers who have signed */}
        <Progress
          value={progressPercentage}
          max={100}
          className="h-2 w-full rounded"
        />

        {/* Informational note: external signers require manual intervention */}
        <AlertBanner
          variant="info"
          message="Si el firmante es externo, el enlace queda pendiente y también puedes registrar la firma manualmente desde secretaría."
        />
      </CardContent>
    </Card>
  );
}
