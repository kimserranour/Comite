import { SessionCase } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import { create } from "zustand";

interface CreateSessionStore {
  // Cases that belong to the session (persisted even when deselected in UI)
  sessionCases: SessionCase[];
  setSessionCases: (cases: SessionCase[]) => void;
  // Currently checked cases in the table (sent in the payload)
  selectedCases: SessionCase[];
  setSelectedCases: (cases: SessionCase[]) => void;
}

export const useCreateSessionStore = create<CreateSessionStore>((set) => ({
  sessionCases: [],
  setSessionCases: (cases) =>
    set({
      sessionCases: Array.from(
        new Map(cases.map((c) => [c.committeeCaseId, c])).values()
      ),
    }),
  selectedCases: [],
  setSelectedCases: (cases) =>
    set({
      selectedCases: Array.from(
        new Map(cases.map((c) => [c.committeeCaseId, c])).values()
      ),
    }),
}));
