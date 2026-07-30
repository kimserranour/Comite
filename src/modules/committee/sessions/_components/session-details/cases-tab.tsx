import { moduleCommitteeCasesId } from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { formatCurrency } from "@/helpers/formatters";
import {
  TABLE_HEAD_CLASS,
  TABLE_HEADER_CLASS,
} from "@/modules/committee/_api/formatters";
import { SessionCase } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import { Eye } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertBanner } from "@/components/general/alert-banner";

/** URL param to open the case review drawer */
export const CASE_REVIEW_OPEN_PARAM = "open";
/** URL param carrying the case ID to review */
export const CASE_REVIEW_ID_PARAM = "id";

interface SessionCasesTabProps {
  /** Cases assigned to the session */
  cases: SessionCase[];
  isLoading?: boolean;
  isError?: boolean;
}

/**
 * Displays the list of cases in a session as a table.
 * Each row has a "Revisar" button that opens the case review drawer.
 */
export function SessionCasesTab({
  cases,
  isLoading,
  isError,
}: SessionCasesTabProps) {
  const [, setSearchParams] = useSearchParams();
  const { canRead } = useModulePermissions(moduleCommitteeCasesId);

  /** Opens the case review drawer by setting URL params */
  const handleOpenReview = (caseId: string) => {
    setSearchParams((prev) => {
      prev.set(CASE_REVIEW_OPEN_PARAM, "true");
      prev.set(CASE_REVIEW_ID_PARAM, caseId);
      return prev;
    });
  };

  // Error state
  if (isError) {
    return (
      <AlertBanner
        variant="error"
        message="Error al cargar los casos de la sesión."
        className="mt-4"
      />
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="mt-4 flex flex-col gap-6">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mt-4 flex flex-col gap-6">
      {/* Empty state card — shown when no cases have been added to the session yet */}
      {cases.length === 0 && (
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Agregar casos a esta sesión</CardTitle>
            <CardDescription>
              Selecciona casos pendientes de sesión con la misma clasificación
              para sumarlos al paquete actual.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-md text-muted-foreground rounded-lg border p-4 text-xs">
              No hay casos adicionales disponibles para esta sesión.
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cases table: folio, client, amounts, and review action */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Casos del paquete</CardTitle>
          <CardDescription>
            Vista ejecutiva con los montos que más se consultan durante la
            revisión.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className={TABLE_HEADER_CLASS}>
                <TableHead className={TABLE_HEAD_CLASS}>ID Caso</TableHead>
                <TableHead className={TABLE_HEAD_CLASS}>
                  Cliente / Grupo
                </TableHead>
                <TableHead className={TABLE_HEAD_CLASS}>Lista c/IVA</TableHead>
                <TableHead className={TABLE_HEAD_CLASS}>
                  A financiar c/IVA
                </TableHead>
                {canRead && (
                  <TableHead className={TABLE_HEAD_CLASS}>Acciones</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {cases.map((sessionCase) => (
                <TableRow key={sessionCase.folio}>
                  <TableCell>
                    <span className="text-primary text-sm font-medium">
                      {sessionCase.folio}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-foreground text-sm font-medium">
                        {sessionCase.clientName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-foreground text-sm">
                      {formatCurrency(sessionCase.totalAmount)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-foreground text-sm">
                      {formatCurrency(sessionCase.financingValue)}
                    </span>
                  </TableCell>
                  {canRead && (
                    <TableCell>
                      {/* Opens the case review drawer for this case */}
                      <Button
                        variant="outline"
                        onClick={() =>
                          handleOpenReview(String(sessionCase.committeeCaseId))
                        }
                      >
                        <Eye className="h-5 w-5" />
                        Revisar
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
