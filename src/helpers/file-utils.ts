export function isExcelFile(fileName: string | null | undefined): boolean {
  if (!fileName) return false;
  return /\.(xlsx?|xls)$/i.test(fileName);
}

export function downloadFile(url: string, fileName: string): void {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.click();
}
