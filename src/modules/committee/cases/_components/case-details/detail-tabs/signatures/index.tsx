import { useParams } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";
import { useGetCommitteeCaseSigners } from "./_api/use-get-case-signers";
import { SignatureStates } from "./signatures-states";
import { SignersCard } from "./signers-table";
import { WitnessesCard } from "./witnesses-table";

/**
 * Tab displaying the signature status and participants for a committee case.
 * Shows signers, witnesses, and overall signing progress.
 * A warning banner is displayed prompting the user to generate the dictamen PDF first.
 */
export function CaseSignaturesTab() {
  const { caseId } = useParams<{ caseId: string }>();
  // Parsed case ID as number for the mutation
  const committeeCaseId = Number(caseId);

  // Fetches signers and witnesses for this committee case
  const {
    data: signers,
    isLoading,
    isError,
  } = useGetCommitteeCaseSigners({
    committeCaseId: caseId || "",
  });

  const { data: caseDetail } = useGetCaseDetail({
    caseId: committeeCaseId || 0,
  });

  // Status IDs for determining when to show signer actions
  const PENDING_SIGNATURE_CASE_STATUS = 4;
  const RESOLVED_CASE_STATUS = 5;
  const REJECTED_RESOLUTION = 3;

  // Show actions when: dictamen is pending signature, or when resolved but resolution was rejected
  const showActions =
    caseDetail?.dictamenStatus?.id === PENDING_SIGNATURE_CASE_STATUS ||
    (caseDetail?.dictamenStatus?.id === RESOLVED_CASE_STATUS &&
      caseDetail.resolutionStatus?.id === REJECTED_RESOLUTION);

  // Loading state: renders skeleton placeholders for all sections
  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        {/* Warning banner: PDF must be generated before signing can proceed */}
        <AlertBanner
          variant="warning"
          message="Primero genera el dictamen PDF para habilitar el envío a firma."
        />

        {/* Signature states skeleton */}
        <div className="flex flex-col gap-4 rounded-md border p-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-96" />
          </div>
          <Skeleton className="h-12 w-full" />
        </div>

        {/* Signers card skeleton */}
        <div className="flex flex-col gap-4 rounded-md border p-4">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-48 w-full" />
        </div>

        {/* Witnesses card skeleton */}
        <div className="flex flex-col gap-4 rounded-md border p-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  // Error state: shows warning banner, error message, and empty placeholder cards
  if (isError) {
    return (
      <div className="flex flex-col gap-6">
        <AlertBanner
          variant="warning"
          message="Primero genera el dictamen PDF para habilitar el envío a firma."
        />
        <p className="text-destructive text-sm">
          Error al cargar la información de firmas.
        </p>
        {/* Renders SignatureStates with empty data to maintain layout */}
        <SignatureStates />
        <SignersCard
          signers={[]}
          committeeCaseId={committeeCaseId}
          showActions={showActions}
        />
        <WitnessesCard witnesses={[]} />
      </div>
    );
  }

  // Success state: renders the warning banner, signature states, signers list, and witnesses list
  return (
    <div className="flex flex-col gap-6">
      {/* Warning banner: shown regardless of data state */}
      <AlertBanner
        variant="warning"
        message="Primero genera el dictamen PDF para habilitar el envío a firma."
      />

      {/* Overall signing progress and state summary */}
      <SignatureStates />

      {/* List of participants required to sign */}
      <SignersCard
        signers={signers?.participants || []}
        committeeCaseId={committeeCaseId}
        showActions={showActions}
      />

      {/* List of witness participants (receive evidence but do not sign) */}
      <WitnessesCard witnesses={signers?.nonSigners || []} />
    </div>
  );
}
