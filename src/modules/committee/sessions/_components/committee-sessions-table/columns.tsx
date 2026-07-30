import { formatDate } from "@/helpers/formatters";
import { SIZE_SESSION_BADGE_STYLES } from "@/modules/committee/_api/formatters";
import { CommitteeSession } from "@/modules/committee/_api/types";
import { ColumnDef } from "@tanstack/react-table";
import dayjs from "dayjs";
import { Building, Eye, Mail, Pencil, Send, Users, Video } from "lucide-react";
import { useNavigate } from "@/hooks/use-navigate";

import { Badge } from "@/components/ui/badge";
import { DataTableActionsMenu } from "@/components/ui/data-table";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

import {
  SESSION_TYPE_LABELS,
  SIZE_LABELS,
  STATUS_BADGE_STYLES,
} from "../../_api/formatters";

/** URL param for the email preview dialog */
export const EMAIL_PREVIEW_PARAM = "email_preview_id";

const SCHEDULED_STATUS_SESSION = 1;

/** Maps session type ID to its corresponding icon */
const SESSION_TYPE_ICONS: Record<number, React.ReactNode> = {
  1: <Mail className="h-4 w-4" />,
  2: <Video className="h-4 w-4" />,
  3: <Building className="h-4 w-4" />,
};

export interface SessionColumnsProps {
  /** Callback to open the email preview dialog */
  onEmailPreview: (committeeSessionId: number) => void;
  /** Callback to resend session invitation emails */
  onResendEmails: (committeeSessionId: number) => void;
  /** Whether the user has write permissions */
  canWrite: boolean;
}

/**
 * Column definitions for the committee sessions table.
 * Includes session metadata, status badges, and actions menu.
 */
export const sessionColumns = ({
  onEmailPreview,
  onResendEmails,
  canWrite,
}: SessionColumnsProps): ColumnDef<CommitteeSession>[] => [
  // Session folio/identifier
  {
    id: "folio",
    accessorKey: "folio",
    header: "Folio",
    cell: ({ row }) => (
      <span className="text-primary text-sm font-medium">
        {row.original.folio}
      </span>
    ),
  },

  // Session type with icon: En línea, Virtual, Presencial
  {
    id: "tipo",
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => (
      <span className="text-primary flex items-center gap-2 text-sm">
        {SESSION_TYPE_ICONS[row.original.type.id]}
        {SESSION_TYPE_LABELS[row.original.type.id]}
      </span>
    ),
  },

  // Case size badge: Mayor (indigo) or Menor (gray)
  {
    id: "tamano",
    accessorKey: "isMayor",
    header: "Tamaño",
    cell: ({ row }) => {
      const badgeClass =
        SIZE_SESSION_BADGE_STYLES[SIZE_LABELS[String(row.original.isMayor)]] ||
        "border border-slate-200 bg-slate-100 text-slate-800";
      return (
        <Badge className={badgeClass}>
          {SIZE_LABELS[String(row.original.isMayor)]}
        </Badge>
      );
    },
  },

  // Scheduled date and time
  {
    id: "fecha",
    accessorKey: "scheduledAt",
    header: "Fecha",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="text-foreground text-sm font-medium">
          {formatDate(row.original.scheduledAt)}
        </span>
        <span className="text-muted-foreground text-xs">
          {dayjs(row.original.scheduledAt).format("hh:mm A")}
        </span>
      </div>
    ),
  },

  // Number of cases assigned to the session
  {
    id: "casos",
    accessorKey: "caseCount",
    header: "Casos",
    cell: ({ row }) => (
      <span className="text-foreground text-sm font-medium">
        {row.original.caseCount}
      </span>
    ),
  },

  // Number of participants with a Users icon
  {
    id: "participantes",
    accessorKey: "participantCount",
    header: "Participantes",
    cell: ({ row }) => (
      <span className="text-foreground flex gap-2 text-sm">
        <Users className="text-muted-foreground h-4 w-4" />
        {row.original.participantCount}
      </span>
    ),
  },

  // Session status badge: Programada (sky), En curso (green), Finalizada (gray)
  {
    id: "estado",
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => {
      const badgeClass =
        STATUS_BADGE_STYLES[row.original.status.id] ||
        "border border-slate-200 bg-slate-100 text-slate-800";
      return <Badge className={badgeClass}>{row.original.status.name}</Badge>;
    },
  },

  // Invitation email status: Enviada (green) or Pendiente (gray)
  {
    id: "convocatoria",
    accessorKey: "emailsSent",
    header: "Convocatoria",
    cell: ({ row }) => {
      const badgeClass = row.original.emailsSent
        ? "border border-green-200 bg-green-100 text-green-800"
        : "border border-slate-200 bg-slate-100 text-slate-800";
      return (
        <Badge className={badgeClass}>
          {row.original.emailsSent ? "Enviada" : "Pendiente"}
        </Badge>
      );
    },
  },

  // Actions menu: view detail, edit (only if status=Programada), preview email, resend emails (only if status=Programada)
  {
    id: "actions",
    header: () => <div className="text-center">Acciones</div>,
    cell: ({ row }) => {
      const navigate = useNavigate();
      return (
        <div className="text-center">
          <DataTableActionsMenu className="w-full">
            {/* Navigate to session detail page */}
            <DropdownMenuItem
              onClick={() =>
                navigate(
                  `/committee/sessions/${row.original.committeeSessionId}`
                )
              }
            >
              <Eye />
              Ver detalle
            </DropdownMenuItem>

            {/* Edit session — only available for scheduled sessions */}
            {row.original.status.id === SCHEDULED_STATUS_SESSION &&
              canWrite && (
                <DropdownMenuItem
                  onClick={() =>
                    navigate(
                      `/committee/sessions/${row.original.committeeSessionId}/edit`
                    )
                  }
                >
                  <Pencil />
                  Editar sesión
                </DropdownMenuItem>
              )}

            {/* Preview the invitation email */}
            <DropdownMenuItem
              onClick={() => onEmailPreview(row.original.committeeSessionId)}
            >
              <Mail />
              Vista previa de correo
            </DropdownMenuItem>

            {/* Resend invitation emails — only available for scheduled sessions */}
            {row.original.status.id === SCHEDULED_STATUS_SESSION &&
              canWrite && (
                <DropdownMenuItem
                  onClick={() =>
                    onResendEmails(row.original.committeeSessionId)
                  }
                >
                  <Send />
                  Enviar convocatoria
                </DropdownMenuItem>
              )}
          </DataTableActionsMenu>
        </div>
      );
    },
  },
];
