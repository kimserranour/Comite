import { CaseLogbookSummary } from "./case-logbook-summary";
import { CaseLogbookTimeline } from "./case-logbook-timeline";

/**
 * Tab container for the case logbook section.
 * Composed of the timeline (chronological event history) and the summary KPIs.
 */
export function CaseLogbookTab() {
  return (
    <div className="flex flex-col gap-6">
      {/* Chronological timeline of all audit log events for this case */}
      <CaseLogbookTimeline />

      {/* Summary panel with KPIs: total logs, signed count, and elapsed time */}
      <CaseLogbookSummary />
    </div>
  );
}
