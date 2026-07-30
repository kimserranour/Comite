import { Calendar, Clock, ExternalLink, Users, Video } from "lucide-react";

import { Button } from "@/components/ui/button";

import { formatDate } from "@/helpers/formatters";

import { Session } from "./_api/types";

interface SessionInfoProps {
  /** The session data to display */
  session: Session;
}

/**
 * Displays key information about a committee session.
 * Includes session folio, date/time, modality, case count, meeting link, and invitation status.
 */
export function SessionInfo({ session }: SessionInfoProps) {
  // Parse scheduled date once to derive both formatted date and time strings
  const scheduledDate = new Date(session.scheduledAt);
  const formattedDate = formatDate(session.scheduledAt);
  const formattedTime = `${String(scheduledDate.getHours()).padStart(2, "0")}:${String(scheduledDate.getMinutes()).padStart(2, "0")}`;

  return (
    <div className="flex flex-col gap-6 rounded-md border p-5 shadow-sm">
      {/* Session header: folio and session type (Mayor/Menor) */}
      <div>
        <div className="flex items-center gap-3">
          <Calendar className="h-5 w-5" />
          <h2 className="text-foreground text-xl font-semibold">
            {session.folio}
          </h2>
        </div>
        <p className="text-muted-foreground text-xs">
          Sesión de comité {session.isMayor ? "Mayor" : "Menor"}
        </p>
      </div>

      {/* Info grid: 4 metric cards — Date, Time, Modality, Case count */}
      <div className="grid grid-cols-4 gap-4">
        {/* Scheduled date */}
        <div className="flex flex-col gap-1.5 rounded-lg">
          <div className="text-muted-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span className="text-xs font-medium">Fecha</span>
          </div>
          <p className="text-foreground text-sm font-semibold">
            {formattedDate}
          </p>
        </div>

        {/* Scheduled time (HH:mm format) */}
        <div className="flex flex-col gap-1.5 rounded-lg">
          <div className="text-muted-foreground flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span className="text-xs font-medium">Hora</span>
          </div>
          <p className="text-foreground text-sm font-semibold">
            {formattedTime}
          </p>
        </div>

        {/* Session modality (e.g., virtual, in-person) */}
        <div className="flex flex-col gap-1.5 rounded-lg">
          <div className="text-muted-foreground flex items-center gap-2">
            <Video className="h-4 w-4" />
            <span className="text-xs font-medium">Modalidad</span>
          </div>
          <p className="text-foreground text-sm font-semibold capitalize">
            {session.type.name.toLowerCase()}
          </p>
        </div>

        {/* Total number of cases assigned to this session */}
        <div className="flex flex-col gap-1.5 rounded-lg">
          <div className="text-muted-foreground flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="text-xs font-medium">Casos en sesión</span>
          </div>
          <p className="text-foreground text-sm font-semibold">
            {session.statistics.caseCount}
          </p>
        </div>
      </div>

      {/* Conditional banners: meeting link and invitation status */}
      <div className="flex flex-col gap-3">
        {/* Meeting link banner — only shown when a link is present */}
        {session.meetingLink && (
          <div className="flex items-center justify-between rounded-md border border-blue-200 bg-blue-50 px-3 py-2">
            <div className="flex items-center gap-4">
              <Video className="h-4 w-4 text-blue-500" />
              <div>
                <span className="text-sm text-sky-900">
                  Enlace de la reunión
                </span>
                <p className="text-sm text-sky-600">{session.meetingLink}</p>
              </div>
            </div>
            {/* Opens the meeting link in a new tab; prepends https:// if no protocol is present */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (session.meetingLink?.trim()) {
                  const url = session.meetingLink.startsWith("http")
                    ? session.meetingLink
                    : `https://${session.meetingLink}`;
                  window.open(url, "_blank", "noopener,noreferrer");
                }
              }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Abrir
            </Button>
          </div>
        )}

        {/* Invitation status banner — always shown with a color indicating sent/pending */}
        <div className="gap-2 rounded-md border border-green-200 bg-green-50 px-3 py-2">
          <span className="text-sm text-green-700">
            {session.emailsSent
              ? "Convocatoria enviada"
              : "Convocatoria pendiente de enviar"}
          </span>
        </div>
      </div>
    </div>
  );
}
