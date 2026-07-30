import { useGetCommitteeCaseSigners } from "@/modules/committee/cases/_components/case-details/detail-tabs/signatures/_api/use-get-case-signers";
import { useSearchParams } from "@/hooks/use-search-params";

import { Separator } from "@/components/ui/separator";

import { CASE_REVIEW_ID_PARAM } from "../../cases-tab";
import { DictamenPDF } from "./dictamen-pdf";
import { SignatoriesList } from "./signatories-list";
import { WitnessesList } from "./witnesses-list";

/**
 * Tab content for the dictamen section of a case review drawer.
 * Displays the dictamen PDF followed by the list of signatories and witnesses.
 */
export function SessionDictamenTab() {
  const [searchParams] = useSearchParams();
  const caseId = searchParams.get(CASE_REVIEW_ID_PARAM);

  // Fetches signers and witnesses for this case
  const { data: signers } = useGetCommitteeCaseSigners({
    committeCaseId: caseId || "",
  });

  return (
    <div className="flex flex-col gap-4">
      {/* Generated dictamen PDF with preview and download actions */}
      <DictamenPDF />

      <Separator />

      {/* List of signatories (participants required to sign) */}
      <SignatoriesList signatories={signers?.participants || []} />

      {/* List of witnesses (participants who receive evidence but do not sign) */}
      <WitnessesList witnesses={signers?.nonSigners || []} />
    </div>
  );
}
