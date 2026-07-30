/** Maps session type ID to its Spanish label */
export const SESSION_TYPE_LABELS: Record<number, string> = {
  1: "En línea",
  2: "Virtual",
  3: "Presencial",
};

/** Maps isMayor boolean to its Spanish label */
export const SIZE_LABELS: Record<string, string> = {
  true: "Mayor",
  false: "Menor",
};

/** Maps isMayor boolean to Tailwind classes for case size badge styling */
export const SIZE_BADGE_STYLES: Record<string, string> = {
  true: "border border-indigo-200 bg-indigo-100 text-indigo-800",
  false: "border border-slate-200 bg-slate-100 text-slate-800",
};

/** Maps session status ID to Tailwind classes for status badge styling */
export const STATUS_BADGE_STYLES: Record<number, string> = {
  // Programada (scheduled)
  1: "border border-sky-200 bg-sky-100 text-sky-800",
  // En curso (in progress)
  2: "border border-green-200 bg-green-100 text-green-800",
  // Finalizada (finished)
  3: "border border-slate-200 bg-slate-100 text-slate-800",
};
