import { create } from "zustand";

import { CommitteeCaseListItem } from "../_api/types";

interface CommitteeStore {
  /** List of cases currently selected in the table for batch operations */
  selectedCases: CommitteeCaseListItem[];
  /**
   * Sets the selected cases.
   * Deduplicates by committeeCaseId using a Map to prevent duplicate entries.
   */
  setSelectedCases: (cases: CommitteeCaseListItem[]) => void;
}

export const useCommitteeStore = create<CommitteeStore>((set) => ({
  selectedCases: [],
  setSelectedCases: (cases) =>
    set({
      selectedCases: Array.from(
        new Map(cases.map((c) => [c.committeeCaseId, c])).values()
      ),
    }),
}));
