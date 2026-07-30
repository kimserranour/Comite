/**
 * Empty state shown in the dictamen tab when no dictamen has been generated yet.
 * Guides the user to generate the PDF to continue the signing flow.
 */
import { FileText } from "lucide-react";

export function NoDictamenMessage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-md border p-5 shadow-sm">
      <FileText className="h-10 w-10 text-gray-300" />
      <h3 className="text-lg font-medium">No hay dictamen generado</h3>
      <p className="text-muted-foreground text-sm">
        Genera el PDF desde este tab para continuar con el flujo de firma.
      </p>
    </div>
  );
}
