import { useParams } from "next/navigation";

import { useGetCommitteeCaseLogSummary } from "./_api/use-get-committee-caselog-summary";

/**
 * Displays a compact summary grid of case activity metrics:
 * total events, registered signatures, generated opinions, and time in committee.
 * Intended to be placed above the timeline inside the logbook tab.
 */
export function CaseLogbookSummary() {
  const { caseId } = useParams<{ caseId: string }>();
  const committeeCaseId = Number(caseId);

  const { data } = useGetCommitteeCaseLogSummary(committeeCaseId);
  const stats = [
    { value: data?.logsCount, label: "Total eventos" },
    { value: data?.signed, label: "Firmas registradas" },
    { value: data?.elapsedTime, label: "Tiempo en comité" },
  ];

  return (
    <div className="rounded-lg border p-5 shadow-sm">
      <p className="m-4 text-base font-medium">Resumen de actividad</p>
      <div className="mb-6 grid grid-cols-2 gap-3 text-center md:grid-cols-3">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col rounded-lg border bg-gray-50 p-3"
          >
            <span className="text-2xl font-bold">{stat.value}</span>
            <span className="text-muted-foreground text-xs">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
