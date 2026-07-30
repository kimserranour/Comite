import { useState } from "react";
import { Copy, KeyRound } from "lucide-react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useGetCaseDetail } from "./_api/use-get-case-detail";

/**
 * Displays the Ekatena platform access credentials for a committee case.
 * Shows a password used to access the external Ekatena expediente.
 * Hidden when no password is available or when the case is a credit line.
 */
export function EkatenaAccess() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Falls back to an error message if the password is not available from the API
  const EKATENA_KEY =
    caseDetail?.ekatenaPassword || "Error al obtener contraseña";
  const [copied, setCopied] = useState(false);

  /**
   * Copies the Ekatena password to the clipboard.
   * Shows "Copiado" feedback for 2 seconds, then resets.
   * Falls back gracefully on older browsers that don't support clipboard API.
   */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EKATENA_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      setCopied(false);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Hides the component entirely when no password is available or for credit line cases
  if (!caseDetail?.ekatenaPassword || caseDetail.isLineCredit) return null;

  return (
    <div className="rounded-md border p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <KeyRound className="text-muted-foreground h-5 w-5" />
          <h3 className="text-base font-semibold">Acceso a Ekatena</h3>
        </div>
        {/* Copy button: toggles label between "Copiar" and "Copiado" */}
        <Button variant="outline" onClick={handleCopy}>
          <Copy className="h-5 w-5" />
          {copied ? "Copiado" : "Copiar"}
        </Button>
      </div>
      <p className="text-muted-foreground mb-3 text-sm">
        Usa esta contraseña para consultar el expediente en Ekatena.
      </p>
      <div className="grid grid-cols-4">
        <Input value={EKATENA_KEY} readOnly />
      </div>
    </div>
  );
}
