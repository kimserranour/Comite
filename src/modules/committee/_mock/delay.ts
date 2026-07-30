/**
 * Simulates network latency so loading states, skeletons and optimistic UI
 * behave the same way they do against the real backend.
 */
export function mockDelay<T>(value: T, milliseconds = 400): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), milliseconds);
  });
}

/** Applies `Start`/`Limit` pagination to an in-memory collection. */
export function paginate<T>(items: T[], start: number, limit: number): T[] {
  return items.slice(start, start + limit);
}

function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/** Case-insensitive, accent-tolerant substring match across the given fields. */
export function matchesSearch(
  search: string,
  ...fields: (string | null | undefined)[]
): boolean {
  const needle = normalizeText(search.trim());
  if (!needle) return true;

  return fields.some((field) => field && normalizeText(field).includes(needle));
}
