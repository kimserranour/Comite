import { SessionCasesTable } from ".";

/** Props for SessionCasesReview - optionally accepts a validation error message to display below the table */
interface SessionCasesReviewProps {
  error?: string | null;
}

/**
 * SessionCasesReview - Wraps SessionCasesTable with data fetching.
 * Fetches available session cases via useGetSessionCases and passes them down to SessionCasesTable.
 * Displays a validation error message if one is provided by the parent form.
 */
export function SessionCasesReview({ error }: SessionCasesReviewProps) {
  // Fetch available cases from the session cases query

  return (
    <div className="rounded-lg border bg-white">
      {/* Table with selectable, searchable case list */}
      <SessionCasesTable />
      {/* Validation error displayed below the table when cases or participants are missing */}
      {error && <p className="text-destructive px-4 py-2 text-xs">{error}</p>}
    </div>
  );
}
