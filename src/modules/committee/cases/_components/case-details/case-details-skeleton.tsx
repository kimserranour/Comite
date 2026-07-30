import { Skeleton } from "@/components/ui/skeleton";

// Loading skeleton that mirrors the CaseDetailContent layout while data is being fetched
export function CaseDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      {/* Header skeleton: title row + badges + step indicator placeholder */}
      <div className="border-border bg-card rounded-md border p-6 shadow-sm">
        <div className="flex flex-col gap-4">
          {/* Title, badges, and back button area */}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              {/* Main title line */}
              <Skeleton className="mb-2 h-7 w-64" />
              {/* Status, size, and resolution badges */}
              <div className="flex gap-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
              </div>
            </div>
            {/* Documents button placeholder */}
            <Skeleton className="h-9 w-16" />
          </div>
          {/* Step indicator placeholder */}
          <Skeleton className="h-12 w-full" />
        </div>
      </div>

      {/* Finance KPI cards row: 5 skeletons for Amount IVA, Amount, Session, Date, Documents */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    </div>
  );
}
