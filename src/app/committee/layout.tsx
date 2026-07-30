import { Suspense } from "react";

/**
 * Every Committee screen reads its filter, tab and dialog state from URL search
 * params. Next requires those reads to sit under a Suspense boundary so the
 * shell can be prerendered while the param-dependent tree renders on the
 * client.
 */
export default function CommitteeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<CommitteeLoadingFallback />}>{children}</Suspense>;
}

function CommitteeLoadingFallback() {
  return (
    <div className="flex h-full flex-col gap-5 p-6">
      <div className="bg-muted h-8 w-64 animate-pulse rounded-md" />
      <div className="bg-muted h-4 w-96 animate-pulse rounded-md" />
      <div className="bg-muted mt-4 h-64 w-full animate-pulse rounded-lg" />
    </div>
  );
}
