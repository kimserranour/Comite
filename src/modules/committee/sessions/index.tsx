import {
  moduleCommitteeId,
  moduleCommitteeSessionsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { PlusIcon } from "lucide-react";
import { useNavigate } from "@/hooks/use-navigate";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";

import { CommitteeSessionsTable } from "./_components/committee-sessions-table";

export function CommitteeSessions() {
  const navigate = useNavigate();
  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeSessionsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  return (
    <div className="flex h-full flex-col gap-5 p-6">
      <PageHeader
        title="Sesiones de Comité"
        description="Lo importante aquí es convocar, revisar y dar seguimiento a los casos del paquete."
        actions={
          canWrite && (
            <Button
              onClick={() => {
                navigate("/committee/sessions/create");
              }}
            >
              <PlusIcon />
              Nueva sesión
            </Button>
          )
        }
      />
      <CommitteeSessionsTable />
    </div>
  );
}
