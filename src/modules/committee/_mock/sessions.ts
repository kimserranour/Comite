import type { CommitteeSession } from "../_api/types";
import type { Session } from "../cases/_components/case-details/detail-tabs/session/_api/types";

/** Session list rows — covers scheduled, in progress and finished statuses. */
export const MOCK_COMMITTEE_SESSIONS: CommitteeSession[] = [
  {
    committeeSessionId: 1,
    folio: "SES-2026-014",
    type: { id: 2, name: "Virtual" },
    isMayor: true,
    scheduledAt: "2026-08-04T10:00:00",
    caseCount: 2,
    participantCount: 6,
    status: { id: 1, name: "Programada" },
    emailsSent: true,
  },
  {
    committeeSessionId: 2,
    folio: "SES-2026-013",
    type: { id: 3, name: "Presencial" },
    isMayor: true,
    scheduledAt: "2026-07-30T09:30:00",
    caseCount: 3,
    participantCount: 7,
    status: { id: 2, name: "En curso" },
    emailsSent: true,
  },
  {
    committeeSessionId: 3,
    folio: "SES-2026-012",
    type: { id: 1, name: "En línea" },
    isMayor: false,
    scheduledAt: "2026-07-22T16:00:00",
    caseCount: 3,
    participantCount: 5,
    status: { id: 3, name: "Finalizada" },
    emailsSent: true,
  },
  {
    committeeSessionId: 4,
    folio: "SES-2026-011",
    type: { id: 2, name: "Virtual" },
    isMayor: true,
    scheduledAt: "2026-07-09T11:00:00",
    caseCount: 3,
    participantCount: 6,
    status: { id: 3, name: "Finalizada" },
    emailsSent: true,
  },
  {
    committeeSessionId: 5,
    folio: "SES-2026-010",
    type: { id: 1, name: "En línea" },
    isMayor: false,
    scheduledAt: "2026-06-30T15:30:00",
    caseCount: 0,
    participantCount: 4,
    status: { id: 3, name: "Finalizada" },
    emailsSent: false,
  },
  {
    committeeSessionId: 6,
    folio: "SES-2026-015",
    type: { id: 3, name: "Presencial" },
    isMayor: false,
    scheduledAt: "2026-08-11T09:00:00",
    caseCount: 0,
    participantCount: 3,
    status: { id: 1, name: "Programada" },
    emailsSent: false,
  },
];

const SESSION_PARTICIPANTS = [
  {
    committeeParticipantId: 1,
    name: "Mariana Ortega",
    email: "mariana.ortega@brel.mx",
    type: { id: 1, name: "Interno" },
    role: { id: 6, name: "Presidente" },
    isAssistant: true,
    isSigner: true,
  },
  {
    committeeParticipantId: 2,
    name: "Roberto Cepeda",
    email: "roberto.cepeda@brel.mx",
    type: { id: 1, name: "Interno" },
    role: { id: 2, name: "Secretario" },
    isAssistant: true,
    isSigner: true,
  },
  {
    committeeParticipantId: 3,
    name: "Laura Mendoza",
    email: "laura.mendoza@brel.mx",
    type: { id: 1, name: "Interno" },
    role: { id: 1, name: "Analista" },
    isAssistant: true,
    isSigner: false,
  },
  {
    committeeParticipantId: 4,
    name: "Fernando Rueda",
    email: "fernando.rueda@consejo.mx",
    type: { id: 2, name: "Externo" },
    role: { id: 5, name: "Consejero Externo" },
    isAssistant: true,
    isSigner: true,
  },
  {
    committeeParticipantId: 5,
    name: "Patricia Lugo",
    email: "patricia.lugo@brel.mx",
    type: { id: 1, name: "Interno" },
    role: { id: 3, name: "Dirección" },
    isAssistant: true,
    isSigner: true,
  },
  {
    committeeParticipantId: 6,
    name: "Hugo Barrera",
    email: "hugo.barrera@brel.mx",
    type: { id: 1, name: "Interno" },
    role: { id: 4, name: "Consejero Interno" },
    isAssistant: false,
    isSigner: false,
  },
];

/** Cases assigned to each session, keyed by session id. */
const SESSION_CASES: Record<number, Session["cases"]> = {
  1: [
    {
      committeeCaseId: 103,
      folio: "CC-2026-0103",
      clientName: "Constructora Vertex",
      scope: "Individual",
      totalAmount: 8_400_000,
      financingValue: 6_720_000,
    },
    {
      committeeCaseId: 104,
      folio: "CC-2026-0104",
      clientName: "Logística Peninsular",
      scope: "Individual",
      totalAmount: 2_150_000,
      financingValue: 1_720_000,
    },
  ],
  2: [
    {
      committeeCaseId: 105,
      folio: "CC-2026-0105",
      clientName: "Grupo Alimentario Norte",
      scope: "Grupo",
      totalAmount: 12_600_000,
      financingValue: 10_080_000,
    },
    {
      committeeCaseId: 106,
      folio: "CC-2026-0106",
      clientName: "Refacciones Industriales MX",
      scope: "Individual",
      totalAmount: 960_000,
      financingValue: 768_000,
    },
    {
      committeeCaseId: 115,
      folio: "CC-2026-0115",
      clientName: "Plásticos del Centro",
      scope: "Individual",
      totalAmount: 3_950_000,
      financingValue: 3_160_000,
    },
  ],
  3: [
    {
      committeeCaseId: 108,
      folio: "CC-2026-0108",
      clientName: "Maquinaria Pesada del Golfo",
      scope: "Grupo",
      totalAmount: 15_300_000,
      financingValue: 12_240_000,
    },
    {
      committeeCaseId: 109,
      folio: "CC-2026-0109",
      clientName: "Servicios Médicos Integrales",
      scope: "Individual",
      totalAmount: 3_200_000,
      financingValue: 2_560_000,
    },
    {
      committeeCaseId: 110,
      folio: "CC-2026-0110",
      clientName: "Textiles Cuautitlán",
      scope: "Individual",
      totalAmount: 1_780_000,
      financingValue: 1_424_000,
    },
  ],
  4: [
    {
      committeeCaseId: 111,
      folio: "CC-2026-0111",
      clientName: "Distribuidora Occidente",
      scope: "Grupo",
      totalAmount: 6_900_000,
      financingValue: 5_520_000,
    },
    {
      committeeCaseId: 112,
      folio: "CC-2026-0112",
      clientName: "Panificadora La Espiga",
      scope: "Individual",
      totalAmount: 740_000,
      financingValue: 592_000,
    },
    {
      committeeCaseId: 113,
      folio: "LC-2026-0045",
      clientName: "Autopartes Selectas",
      scope: "Individual",
      totalAmount: 2_500_000,
      financingValue: 0,
    },
  ],
  5: [],
  6: [],
};

const MEETING_LINKS: Record<number, string | null> = {
  1: "https://meet.google.com/abc-defg-hij",
  2: null,
  3: "https://teams.microsoft.com/l/meetup-join/demo",
  4: "https://meet.google.com/klm-nopq-rst",
  5: "https://meet.google.com/uvw-xyza-bcd",
  6: null,
};

/** Builds the full session detail for a given session id. */
export function buildMockSessionDetail(sessionId: number): Session | null {
  const listItem = MOCK_COMMITTEE_SESSIONS.find(
    (session) => session.committeeSessionId === sessionId
  );
  if (!listItem) return null;

  const participants = SESSION_PARTICIPANTS.slice(
    0,
    listItem.participantCount
  );
  const cases = SESSION_CASES[sessionId] ?? [];

  return {
    committeeSessionId: listItem.committeeSessionId,
    folio: listItem.folio,
    type: listItem.type,
    isMayor: listItem.isMayor,
    scheduledAt: listItem.scheduledAt,
    meetingLink: MEETING_LINKS[sessionId] ?? null,
    emailsSent: listItem.emailsSent,
    status: listItem.status,
    statistics: {
      caseCount: cases.length,
      assistantCount: participants.filter((p) => p.isAssistant).length,
      signerCount: participants.filter((p) => p.isSigner).length,
      witnessCount: participants.filter((p) => !p.isSigner && p.isAssistant)
        .length,
    },
    participants,
    cases,
  };
}
