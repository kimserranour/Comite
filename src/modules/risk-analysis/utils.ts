export { sanitizeFileName } from "@/helpers/sanitize-file-name";
export { formatCurrency, formatDate as formatIsoDate } from "@/helpers/formatters";

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}
