import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { Signer } from "@/modules/committee/cases/_components/case-details/detail-tabs/signatures/_api/types";
import { useResendSignerEmail } from "@/modules/committee/cases/_components/case-details/detail-tabs/signatures/_api/use-resend-signer-email";
import { Mail } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertBanner } from "@/components/general/alert-banner";

import { cn } from "@/helpers/cn";

import { CASE_REVIEW_ID_PARAM } from "../../cases-tab";

/** Maps signatory status to its display label and badge styling */
const SIGNATORY_STATUS_STYLES: Record<
  string,
  { label: string; badge: string }
> = {
  signed: {
    label: "Firmado",
    badge: "border-green-200 bg-green-100 text-green-800",
  },
  pending: {
    label: "Pendiente",
    badge: "border-yellow-200 bg-yellow-100 text-yellow-800",
  },
};

interface SignatoryItemProps {
  signatory: Signer;
}

/** Renders a single signatory row with name, role, external badge, and status */
function SignatoryItem({ signatory }: SignatoryItemProps) {
  const status = signatory.hasSigned ? "signed" : "pending";
  const statusStyle = SIGNATORY_STATUS_STYLES[status];
  const isExternal = signatory.type.id === 2;

  return (
    <div className="flex flex-col gap-1.5 rounded-md border p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-medium">
              {signatory.name}
            </span>
            {/* External badge shown for external participants */}
            {isExternal && (
              <Badge
                variant="outline"
                className="border-red-300 bg-white text-xs text-red-600"
              >
                Externo
              </Badge>
            )}
          </div>
          <span className="text-muted-foreground text-xs">
            {signatory.role.name}
          </span>
        </div>
        <Badge className={cn("text-xs", statusStyle.badge)}>
          {statusStyle.label}
        </Badge>
      </div>
    </div>
  );
}

interface SignatoriesListProps {
  signatories: Signer[];
}

/**
 * Displays the list of signatories for the dictamen.
 * Includes a warning that signatures must be done via email, not in-system.
 */
export function SignatoriesList({ signatories }: SignatoriesListProps) {
  const [searchParams] = useSearchParams();
  const caseId = searchParams.get(CASE_REVIEW_ID_PARAM);
  const resendEmail = useResendSignerEmail();
  const { canWrite: canWriteCommitteCases } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);
  const canWrite = canWriteCommitteCases && canWriteCommittee;

  const handleResendEmail = () => {
    if (!caseId) return;
    resendEmail.mutate({ committeeCaseId: Number(caseId) });
  };

  const count = signatories.length;

  // Returns null if no signatories are present
  if (count === 0) {
    return null;
  }

  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Firmantes ({count})</h3>
        {/* Button to resend the signature email - only shown when there are pending signatories */}
        {signatories.some((s) => !s.hasSigned) && canWrite && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleResendEmail}
            disabled={resendEmail.isPending}
          >
            <Mail className="h-5 w-5" />
            Reenviar correo de firma
          </Button>
        )}
      </div>

      {/* Warning: signatures must be done via the email sent to the signatory */}
      <AlertBanner
        variant="warning"
        message="La firma solo puede realizarse desde el correo enviado al firmante. No es posible firmar desde este sistema."
      />

      {/* List of signatory cards */}
      <div className="flex flex-col gap-2">
        {signatories.map((signatory) => (
          <SignatoryItem
            key={signatory.committeeParticipantId}
            signatory={signatory}
          />
        ))}
      </div>
    </div>
  );
}
