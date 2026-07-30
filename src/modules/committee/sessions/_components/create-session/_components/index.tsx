import { useEffect, useRef, useState } from "react";
import {
  SessionCase,
  SessionParticipant,
} from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import { CreatedParticipant } from "@/modules/committee/participants/_api/types";
import { useGetCommitteeSessionDetail } from "@/modules/committee/sessions/_api/use-get-committee-session-detail";
import { useResendCommitteeSessionEmails } from "@/modules/committee/sessions/_api/use-resend-committee-session-emails";
import { ArrowLeft, Info } from "lucide-react";
import { useNavigate } from "@/hooks/use-navigate";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";

import { getSessionTypeLabel } from "../_api/formatters";
import { CreatedSession, SessionDetailsValues } from "../_api/types";
import { useCreateSession } from "../_api/use-create-session";
import { useUpdateSession } from "../_api/use-update-session";
import { useCreateSessionStore } from "../_stores/create-session-store";
import { AddGuestSheet } from "./add-guest-sheet";
import { AttendeesAndSigners } from "./attendees-and-signers";
import { EmailPreviewSheet } from "./email-preview-sheet";
import { ParticipantSummary } from "./participant-summary";
import { SessionCasesReview } from "./session-cases-table/session-cases-review";
import {
  SessionDetailsForm,
  SessionDetailsFormRef,
} from "./session-details-form";
import { SessionSummary } from "./session-summary";

/**
 * CreateSessionForm - Main orchestrator for the session creation/edit flow.
 * Composes all sub-components: session details, cases review, participants management,
 * summary sidebar, and action buttons. Handles validation across all sections.
 *
 * When sessionId is present in URL params, fetches existing session data and operates
 * in edit mode (update mutation). Otherwise operates in create mode (create mutation).
 */
export function CreateSessionForm() {
  const navigate = useNavigate();
  const { sessionId } = useParams<{ sessionId: string }>();
  const isEditing = Boolean(sessionId);

  // Local sheet open/close state
  const [guestSheetOpen, setGuestSheetOpen] = useState(false);
  const [emailPreviewOpen, setEmailPreviewOpen] = useState(false);

  // Session details form values collected from SessionDetailsForm child
  const [sessionFormState, setSessionFormState] =
    useState<SessionDetailsValues>({
      sessionType: 0,
      classification: undefined as unknown as boolean,
      date: "",
      time: "",
      meetingLink: "",
      folio: "Sin folio asignado",
    });

  // Cases selected by the user in this form
  const { setSessionCases, selectedCases, setSelectedCases } =
    useCreateSessionStore();

  // Participants list includes both internal committee members and external guests
  const [participants, setParticipants] = useState<SessionParticipant[]>([]);

  // Validation error messages for cases and participants sections
  const [casesError, setCasesError] = useState<string | null>(null);
  const [participantsError, setParticipantsError] = useState<string | null>(
    null
  );

  // Ref to expose validate() method on SessionDetailsForm for cross-component validation
  const sessionFormRef = useRef<SessionDetailsFormRef>(null);

  // Reset store on unmount (navigating away from create/edit session)
  useEffect(() => {
    return () => {
      setSessionCases([]);
      setSelectedCases([]);
    };
  }, [setSessionCases, setSelectedCases]);

  // Fetch session detail when in edit mode
  const { data: sessionDetail, isLoading } = useGetCommitteeSessionDetail({
    committeeSessionId: Number(sessionId) ?? 0,
    enabled: isEditing,
  });

  // Populate form with existing session data when editing
  useEffect(() => {
    if (sessionDetail && isEditing) {
      setSessionFormState({
        sessionType: sessionDetail.type.id,
        classification: sessionDetail.isMayor,
        date: sessionDetail.scheduledAt?.slice(0, 10) ?? "",
        time: sessionDetail.scheduledAt?.slice(11, 16) ?? "",
        meetingLink: sessionDetail.meetingLink ?? "",
        folio: sessionDetail.folio,
      });

      const casesFromSession = sessionDetail.cases.map(
        (c): SessionCase => ({
          committeeCaseId: c.committeeCaseId,
          folio: c.folio,
          clientName: c.clientName,
          scope: c.scope,
          totalAmount: c.totalAmount,
          financingValue: c.financingValue,
        })
      );
      setSessionCases(casesFromSession);
      setSelectedCases(casesFromSession);

      setParticipants(sessionDetail.participants);
    }
  }, [sessionDetail, isEditing, setSessionCases, setSelectedCases]);

  // Navigates back to the sessions list
  const handleBack = () => {
    navigate("/committee/sessions");
  };

  /**
   * Appends an externally-created participant to the session participants list.
   */
  const handleAddGuest = (participant: CreatedParticipant) => {
    const newParticipant: SessionParticipant = {
      committeeParticipantId: participant.committeeParticipantId,
      name: participant.name,
      email: participant.email,
      role: { id: participant.roleId, name: participant.role },
      type: {
        id:
          participant.type === "asistente"
            ? 1
            : participant.type === "testigo"
              ? 2
              : 2,
        name: participant.type,
      },
      isAssistant:
        participant.type === "asistente" || participant.type === "firmante",
      isSigner: participant.canSign,
    };
    setParticipants((prev) => [...prev, newParticipant]);
  };

  const { mutate: createSession } = useCreateSession();
  const { mutateAsync: updateSession } = useUpdateSession();
  // Mutation hook for resending session invitation emails
  const { mutate: resendEmails } = useResendCommitteeSessionEmails();

  const buildPayload = (): CreatedSession => {
    const sessionTypeId = sessionFormState.sessionType as number;
    const isMayor = sessionFormState.classification as boolean;
    const scheduledAt = new Date(
      `${sessionFormState.date}T${sessionFormState.time}:00Z`
    ).toISOString();

    return {
      Type: { Id: sessionTypeId },
      IsMayor: isMayor,
      ScheduledAt: scheduledAt,
      MeetingLink: sessionFormState.meetingLink ?? "",
      CaseIds: selectedCases.map((c) => c.committeeCaseId),
      Participants: participants.map((p) => ({
        CommitteeParticipantId: Number(p.committeeParticipantId),
        IsAssistant: p.isAssistant,
        IsSigner: p.isSigner,
      })),
    };
  };

  const handleSaveSession = async () => {
    setCasesError(null);
    setParticipantsError(null);

    const isFormValid = await sessionFormRef.current?.validate();
    if (!isFormValid) return;
    if (selectedCases.length === 0) {
      setCasesError("Agrega al menos un caso");
      return;
    }
    if (participants.length === 0) {
      setParticipantsError("Agrega al menos un participante");
      return;
    }

    const payload = buildPayload();

    if (isEditing && sessionId) {
      await updateSession({
        committeeSessionId: Number(sessionId),
        payload,
      });
      // Only resend emails if the update completed successfully
      resendEmails({ committeeSessionId: Number(sessionId) });
    } else {
      createSession(payload);
    }
  };

  return (
    <>
      {/* Header with back navigation */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBack}
          className="shrink-0"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader
          title={
            isEditing ? "Editar sesión de comité" : "Crear sesión de comité"
          }
          description={
            isEditing
              ? "Modifica los datos de la sesión."
              : "Primero define a quién invitas, quién firma y qué casos deben revisar."
          }
        />
      </div>

      {/* Info banner - clarifies the distinction between attendee, witness, and signer */}
      <div className="flex gap-2 rounded-lg border-sky-200 bg-sky-100 px-4 py-3">
        <Info className="h-5 w-5" />
        <p className="text-sm text-sky-800">
          Asistente no es lo mismo que firmante. Aquí separas claramente quién
          revisa, quién solo atestigua y quién firma.
        </p>
      </div>

      {/* Participant summary strip - shows counts and opens the guest sheet */}
      <ParticipantSummary
        attendeesCount={participants.filter((p) => p.isAssistant).length}
        signersCount={participants.filter((p) => p.isSigner).length}
        witnessesCount={participants.filter((p) => !p.isAssistant).length}
        onAddGuest={() => setGuestSheetOpen(true)}
      />

      {/* Two-column layout: main content (4 cols) + summary sidebar (2 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-6 lg:gap-6">
        <div className="flex flex-col gap-4 lg:col-span-4">
          {/* Session details: type, classification, date/time, meeting link */}
          <SessionDetailsForm
            ref={sessionFormRef}
            onValuesChange={setSessionFormState}
            isLoading={isLoading}
            defaultValues={
              isEditing
                ? {
                    sessionType: sessionDetail?.type.id ?? 0,
                    classification: sessionDetail?.isMayor ?? false,
                    date: sessionDetail?.scheduledAt?.slice(0, 10) ?? "",
                    time: sessionDetail?.scheduledAt?.slice(11, 16) ?? "",
                    meetingLink: sessionDetail?.meetingLink ?? "",
                    folio: sessionDetail?.folio ?? "Sin folio asignado",
                  }
                : undefined
            }
          />

          {/* Cases assigned to this session - validated before submission */}
          <SessionCasesReview error={casesError} />

          {/* Attendees (internal) and signers/witnesses management */}
          <AttendeesAndSigners
            participants={participants}
            onParticipantsChange={setParticipants}
            error={participantsError}
          />
        </div>

        {/* Right sidebar: session summary + action buttons */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {/* Live preview of session metadata as user fills the form */}
          <SessionSummary
            sessionTypeLabel={getSessionTypeLabel(sessionFormState.sessionType)}
            classification={sessionFormState.classification}
            casesCount={selectedCases.length}
            participantsCount={participants.length}
          />

          {/* Action buttons: save session and email preview */}
          <div className="flex flex-col gap-2 rounded-lg border bg-white p-4">
            <Button
              type="button"
              className="w-full"
              onClick={handleSaveSession}
            >
              {isEditing ? "Guardar cambios" : "Crear sesión"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => setEmailPreviewOpen(true)}
            >
              Vista previa de correo
            </Button>
          </div>

          {/* Info banner - template preselection is not binding */}
          <div className="flex gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <Info className="h-10 w-10" />
            <p className="text-sm text-slate-800">
              La plantilla sugerida solo preselecciona. Siempre puedes mover
              asistentes, testigos y firmantes antes de crear.
            </p>
          </div>
        </div>
      </div>

      {/* Sheet for adding external guests */}
      <AddGuestSheet
        isOpen={guestSheetOpen}
        onOpenChange={setGuestSheetOpen}
        onAddGuestSuccess={handleAddGuest}
      />

      {/* Email preview sheet showing invitation template */}
      <EmailPreviewSheet
        isOpen={emailPreviewOpen}
        onOpenChange={setEmailPreviewOpen}
        sessionDetails={sessionFormState}
        cases={selectedCases}
        participants={participants}
      />
    </>
  );
}
