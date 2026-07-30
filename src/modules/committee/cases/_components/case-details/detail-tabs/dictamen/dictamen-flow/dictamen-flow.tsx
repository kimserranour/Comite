import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { FileText } from "lucide-react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";

import {
  COMMITTEE_STATUS_IDS,
  useUpdateCommitteeCaseStatus,
} from "../../../_api/use-update-committee-case-status";
import { DictamenFlowCard } from "./dictamen-flow-card";

/** Props for the DictamenFlow component */
interface DictamenFlowProps {
  /** Whether the resolution has been saved (completes step 1 and 2) */
  isResolutionSaved: boolean;
  /** Whether the PDF has been generated (completes step 3) */
  isPdfGenerated: boolean;
  /** Whether the document has been signed (completes step 4) */
  isSigned: boolean;
}

/**
 * Evaluation flow component displaying the 4-step dictamen process.
 * Shows completion status for each step: Resolution, Required Data, PDF, and Signature.
 */
export function DictamenFlow({
  isResolutionSaved,
  isPdfGenerated,
  isSigned,
}: DictamenFlowProps) {
  const { caseId } = useParams<{ caseId: string }>();

  const { mutate: sendToSign, isPending } = useUpdateCommitteeCaseStatus({
    committeeCaseId: Number(caseId) || 0,
    statusId: COMMITTEE_STATUS_IDS.EN_FIRMA,
  });

  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  return (
    <div className="flex flex-col gap-4 rounded-md border p-5 shadow-sm">
      {/* Header with title, subtitle and status badge */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Flujo del dictamen</h3>
          <p className="text-muted-foreground text-sm">
            El dictamen pertenece al caso y se controla solo desde este detalle.
          </p>
        </div>
      </div>

      {/* 3-step flow cards horizontally - spanning full width */}
      <div className="grid grid-cols-3 gap-4">
        {/* Step 1: Resolución - always completed since resolution form exists */}
        <DictamenFlowCard
          number={1}
          title="Resolución"
          status={
            isResolutionSaved ? "Completado" : "Pendiente según resolución"
          }
          isCompleted={isResolutionSaved}
        />

        {/* Step 2: PDF - completed when PDF is generated */}
        <DictamenFlowCard
          number={2}
          title="PDF"
          status={isPdfGenerated ? "Completado" : "Sin generar"}
          isCompleted={isPdfGenerated}
        />

        {/* Step 3: Firma - completed when document is signed */}
        <DictamenFlowCard
          number={3}
          title="Firma"
          status={isSigned ? "Completado" : "Pendiente"}
          isCompleted={isSigned}
        />
      </div>

      {/* Legend text and Generate button - aligned left */}
      <div className="flex flex-col items-start gap-3">
        <p className="text-muted-foreground text-sm">
          Genera el dictamen PDF y envía automáticamente el correo a firmantes y
          testigos.
        </p>

        {/* Generate and send button */}
        {canWrite && (
          <Button
            onClick={() => sendToSign()}
            variant="outline"
            disabled={!isResolutionSaved || isPending || isPdfGenerated}
          >
            <FileText className="h-5 w-5" />
            Generar y enviar a firma
          </Button>
        )}
      </div>
    </div>
  );
}
