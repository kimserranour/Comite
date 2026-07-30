import { formatCurrency } from "@/helpers/formatters";
import {
  SessionCase,
  SessionParticipant,
} from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { getSessionTypeLabel } from "../_api/formatters";
import { SessionDetailsValues } from "../_api/types";

/**
 * EmailPreviewSheet - Displays a read-only preview of the session invitation email.
 * Shows the email subject, recipient list, session details table, and cases table.
 * Used for review before sending the actual invitation.
 */
interface EmailPreviewSheetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  sessionDetails: SessionDetailsValues;
  cases: SessionCase[];
  participants: SessionParticipant[];
}

export function EmailPreviewSheet({
  isOpen,
  onOpenChange,
  sessionDetails,
  cases,
  participants,
}: EmailPreviewSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-2xl">
        {/* Header with title and description */}
        <SheetHeader className="shrink-0 border-b px-6 pt-6 pb-4">
          <div className="flex items-center gap-2">
            <SheetTitle>Vista previa de convocatoria</SheetTitle>
          </div>
          <SheetDescription>
            Correo sobrio y ejecutivo antes del envio.
          </SheetDescription>
        </SheetHeader>

        {/* Email subject line block */}
        <div className="m-3 mr-6 ml-6 rounded-lg border p-3">
          <p className="text-muted-foreground text-sm font-medium">ASUNTO</p>
          <p className="text-sm">
            Convocatoria {sessionDetails.folio ?? "Sin folio asignado"} | Comite
            BREL
          </p>
        </div>

        {/* Scrollable email body container */}
        <div className="flex-1 overflow-y-auto px-6">
          {/* Email container styled as an actual email client view */}
          <div className="rounded-lg border bg-white">
            {/* Recipient header */}
            <div className="border-b px-6 py-4">
              <p className="text-sm font-medium">Para:</p>
              <p className="text-muted-foreground text-sm">
                {participants.map((p) => p.email).join(", ")}
              </p>
            </div>

            {/* Email body with greeting, session detail table, and cases table */}
            <div className="space-y-6 px-6 py-6">
              {/* Greeting and introduction paragraph */}
              <div>
                <h3 className="text-lg font-semibold">
                  Convocatoria de sesion de Comite
                </h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  Hola Miembro del comité, te informamos que se registro una
                  nueva convocatoria de Comité para tu revisión. A continuación
                  podrás consultar el tipo de sesión, la fecha programada y el
                  resumen de casos incluidos.
                </p>
              </div>

              {/* Session detail table: folio, type, date, time, meeting link */}
              <div className="rounded-lg border">
                <div className="bg-muted/50 border-b px-4 py-2">
                  <p className="text-sm font-medium text-gray-600">
                    Detalle de la sesión
                  </p>
                </div>
                <div className="p-0">
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b">
                        <td className="text-muted-foreground w-1/3 p-3">
                          Folio de la sesión
                        </td>
                        <td className="p-3 font-medium">
                          {sessionDetails.folio ?? "Sin folio asignado"}
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-muted-foreground w-1/3 p-3">
                          Tipo de sesión
                        </td>
                        <td className="p-3 font-medium">
                          {getSessionTypeLabel(sessionDetails.sessionType)}
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-muted-foreground w-1/3 p-3">
                          Fecha
                        </td>
                        <td className="p-3 font-medium">
                          {sessionDetails.date || "-"}
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-muted-foreground w-1/3 p-3">
                          Hora
                        </td>
                        <td className="p-3 font-medium">
                          {sessionDetails.time || "-"}
                        </td>
                      </tr>
                      {sessionDetails.meetingLink && (
                        <tr>
                          <td className="text-muted-foreground w-1/3 p-3">
                            Liga de la reunión
                          </td>
                          <td className="p-3">
                            <a
                              href={sessionDetails.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm break-all text-blue-600 hover:underline"
                            >
                              {sessionDetails.meetingLink}
                            </a>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cases table: folio, client name, amount with IVA, amount to finance */}
              <div className="rounded-lg border">
                <div className="bg-muted/50 border-b px-4 py-2">
                  <p className="text-sm font-medium text-gray-600">
                    Casos de la sesión ({cases.length})
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-muted-foreground p-3 text-left font-medium">
                          Folio
                        </th>
                        <th className="text-muted-foreground p-3 text-left font-medium">
                          Cliente
                        </th>
                        <th className="text-muted-foreground p-3 text-right font-medium">
                          Lista C/IVA
                        </th>
                        <th className="text-muted-foreground p-3 text-right font-medium">
                          A financiar
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {cases.map((c) => (
                        <tr
                          key={c.committeeCaseId}
                          className="border-b last:border-b-0"
                        >
                          <td className="p-3">{c.folio}</td>
                          <td className="p-3">{c.clientName}</td>
                          <td className="p-3 text-right">
                            {formatCurrency(c.totalAmount)}
                          </td>
                          <td className="p-3 text-right">
                            {formatCurrency(c.financingValue)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Call-to-action notice with left accent border */}
              <div className="border-l-2 border-blue-600 pl-3">
                <span className="text-muted-foreground text-xs">
                  Favor de ingresar a la sesión para revisar la información y
                  confirmar tu participación.
                </span>
              </div>

              {/* button to open session */}
              <div className="text-left">
                <Button type="button">Abrir sesión</Button>
              </div>

              {/* Auto-disclaimer footer */}
              <p className="text-muted-foreground border-t pt-4 text-sm">
                Este es un correo interno generado automáticamente por el módulo
                de Comité. BREL - Favor de no responder a este mensaje.
              </p>
            </div>
          </div>
        </div>

        {/* Footer with close button */}
        <SheetFooter className="bg-background shrink-0 border-t px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cerrar
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
