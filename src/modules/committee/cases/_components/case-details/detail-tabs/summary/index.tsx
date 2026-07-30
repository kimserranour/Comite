import { EkatenaAccess } from "../../ekatena-access";
import { AnalystConclusion } from "./analyst-conclusion";
import { ArrangementData } from "./arrangement-data";
import { CaseInformation } from "./case-information";
import { ParticipantsTable } from "./participants-table";
import { QuotesIncluded } from "./quotes-included";

/**
 * Tab container for the case summary section.
 * Composed of multiple cards that together provide a complete overview of the committee case.
 */
export function CaseSummaryTab() {
  return (
    <div className="flex flex-col gap-6">
      {/* External access credentials or links (Ekatena platform) */}
      <EkatenaAccess />

      {/* Analyst's written conclusion and recommendation */}
      <AnalystConclusion />

      {/* Core case details: folio, client, amounts, dates, session assignment */}
      <CaseInformation />

      {/* Arrangement/lease data: asset details, financial terms, avals, credit line info */}
      <ArrangementData />

      {/* Included quotes from different funding sources */}
      <QuotesIncluded />

      {/* Participants assigned to the case (roles and contact info) */}
      <ParticipantsTable />
    </div>
  );
}
