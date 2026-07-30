import { useParams } from "next/navigation";

import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";
import { COMMITTEE_STATUS_IDS } from "../../_api/use-update-committee-case-status";
import { CaseResolutionCard } from "./case-resolution";
import { CurrentDictamen } from "./current-dictamen";
import { DictamenFlow } from "./dictamen-flow/dictamen-flow";
import { NoDictamenMessage } from "./no-dictamen-message";

/**
 * CaseEvaluationTab - Tab component for case evaluation/dictamen flow.
 * Manages the resolution form and the evaluation flow status.
 */
export function CaseDictamenTab() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Resolution form card */}
      <CaseResolutionCard />

      {/* Info banner explaining dictamen purpose */}
      <AlertBanner
        variant="info"
        message="El dictamen es el documento oficial del caso. Se genera desde la información precargada del sistema y será el documento que firmarán los participantes requeridos."
      />

      {/* Evaluation flow with 4 status cards */}
      <DictamenFlow
        isResolutionSaved={caseDetail?.resolutionStatus !== null}
        isPdfGenerated={
          (caseDetail?.dictamenStatus?.id ?? 0) >= COMMITTEE_STATUS_IDS.EN_FIRMA
        }
        isSigned={
          (caseDetail?.dictamenStatus?.id ?? 0) >= COMMITTEE_STATUS_IDS.EN_FIRMA
        }
      />

      {/* CurrentDictamen - PDF is generated internally via BlobProvider */}
      {caseDetail &&
        caseDetail.dictamenStatus &&
        caseDetail.dictamenStatus.id >= COMMITTEE_STATUS_IDS.EN_FIRMA && (
          <CurrentDictamen caseDetail={caseDetail} />
        )}

      {caseDetail &&
        caseDetail.dictamenStatus &&
        caseDetail.dictamenStatus.id < COMMITTEE_STATUS_IDS.EN_FIRMA && (
          <NoDictamenMessage />
        )}
    </div>
  );
}
