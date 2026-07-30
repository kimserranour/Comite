export function sanitizeFileName(fileName: string): string {
  const dotIndex = fileName.lastIndexOf(".");
  const hasExtension = dotIndex > 0;
  const name = hasExtension ? fileName.slice(0, dotIndex) : fileName;
  const ext = hasExtension ? fileName.slice(dotIndex) : "";
  return name.replace(/\s+/g, "_") + ext;
}
