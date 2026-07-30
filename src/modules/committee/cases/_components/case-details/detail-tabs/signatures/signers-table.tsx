import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import {
  TABLE_HEAD_CLASS,
  TABLE_HEADER_CLASS,
} from "@/modules/committee/_api/formatters";
import { PenLine, SendIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Signer } from "./_api/types";
import { useResendSignerEmail } from "./_api/use-resend-signer-email";

/** Maps participant type to the corresponding Badge variant */
const statusVariant: Record<string, "secondary" | "outline" | "default"> = {
  interno: "secondary",
  externo: "outline",
};

interface SignersCardProps {
  /** List of signers to display */
  signers: Signer[];
  /** Whether the data is loading (currently unused but available for future) */
  isLoading?: boolean;
  /** The committee case ID for resend email action */
  committeeCaseId: number;
  /** Whether to show action buttons (resend email) - disabled when signing is not available */
  showActions: boolean;
}

/**
 * Displays a table of participants who are required to sign the committee case.
 * Shows each signer's name, email, role, type, and available actions (open evidence, send invitation).
 */
export function SignersCard({
  signers,
  committeeCaseId,
  showActions,
}: SignersCardProps) {
  // Mutation to resend signer email
  const resendSignerEmail = useResendSignerEmail();
  const { canWrite: canWriteCases } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteCases && canWriteCommittee;

  return (
    <div className="flex flex-col gap-4 rounded-md border p-4">
      <div className="flex flex-col gap-2">
        {/* Card header */}
        <div className="flex items-center gap-2">
          <PenLine className="h-5 w-5" />
          <h3 className="font-semibold">Firmantes ({signers.length})</h3>
        </div>
        <p className="text-muted-foreground text-sm">
          Separación clara entre estado, evidencia y acciones de firma.
        </p>
        <Table>
          <TableHeader>
            <TableRow className={TABLE_HEADER_CLASS}>
              <TableHead className={TABLE_HEAD_CLASS}>Firmante</TableHead>
              <TableHead className={TABLE_HEAD_CLASS}>Rol</TableHead>
              <TableHead className={TABLE_HEAD_CLASS}>Tipo</TableHead>
              {showActions && canWrite && (
                <TableHead className={TABLE_HEAD_CLASS}>Acciones</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Empty state when no signers have been registered */}
            {signers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-muted-foreground py-8 text-center"
                >
                  Sin firmantes registrados.
                </TableCell>
              </TableRow>
            ) : (
              signers.map((signer) => (
                <TableRow key={signer.committeeParticipantId}>
                  {/* Signer name and email */}
                  <TableCell>
                    <div className="flex min-w-0 flex-col">
                      <span className="font-medium">{signer.name}</span>
                      <span className="text-muted-foreground text-xs">
                        {signer.email}
                      </span>
                    </div>
                  </TableCell>

                  {/* Role (e.g., Director, Secretary) */}
                  <TableCell>
                    <span className="font-medium">{signer.role.name}</span>
                  </TableCell>

                  {/* Type badge: internal signers get "secondary" style, external get "outline" */}
                  <TableCell>
                    <Badge
                      variant={statusVariant[signer.type.name] ?? "secondary"}
                    >
                      {signer.type.name}
                    </Badge>
                  </TableCell>

                  {/* Action buttons: open evidence and send invitation */}
                  {showActions && !signer.hasSigned && canWrite && (
                    <TableCell>
                      <div>
                        <Button
                          size="sm"
                          onClick={() =>
                            resendSignerEmail.mutate({
                              committeeCaseId,
                              committeeParticipantId:
                                signer.committeeParticipantId,
                            })
                          }
                        >
                          <SendIcon className="size-4" />
                          Enviar
                        </Button>
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
