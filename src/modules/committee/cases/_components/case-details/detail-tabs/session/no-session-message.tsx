import {
  moduleCommitteeId,
  moduleCommitteeSessionsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { Info } from "lucide-react";
import { useNavigate } from "@/hooks/use-navigate";

import { Button } from "@/components/ui/button";

/**
 * Empty state shown when a committee case has not been assigned to a session yet.
 * Provides context about the missing session and a shortcut to create one.
 */
export function NoSessionMessage() {
  const navigate = useNavigate();
  const { canWrite: canWriteSession } = useModulePermissions(
    moduleCommitteeSessionsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);
  const canWrite = canWriteSession && canWriteCommittee;

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-md border p-6 shadow-sm">
      {/* Informational icon — amber color signals a neutral/info state */}
      <Info className="h-10 w-10 text-amber-500" />

      <h3 className="text-lg font-medium">Sin sesión asignada</h3>

      <p className="text-muted-foreground text-center text-sm">
        Este caso aún no ha sido asignado a una sesión de comité. Una vez
        asignado, podrás ver los detalles de la sesión aquí.
      </p>

      {/* Directs the user to the session creation page */}
      {canWrite && (
        <Button
          onClick={() => navigate("/committee/sessions/create")}
        >
          Crear nueva sesión
        </Button>
      )}
    </div>
  );
}
