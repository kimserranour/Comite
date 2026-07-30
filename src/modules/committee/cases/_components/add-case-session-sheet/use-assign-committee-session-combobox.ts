import { useState } from "react";
import { CommitteeSession } from "@/modules/committee/_api/types";
import { useGetSessions } from "@/modules/committee/sessions/_api/use-get-sessions";

import { useDebounce } from "@/hooks/useDebounce";

interface UseAssignCommitteeSessionComboboxOptions {
  onChange?: (sessionId: string) => void;
}

export function useAssignCommitteeSessionCombobox(
  options: UseAssignCommitteeSessionComboboxOptions = {}
) {
  const { onChange } = options;
  const maxVisibleSessions = 8;
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedSession, setSelectedSession] =
    useState<CommitteeSession | null>(null);
  const debouncedSearch = useDebounce(search);

  const SCHEDULED_STATUS_SESSION = "1";

  const {
    data: filteredSessions,
    isLoading,
    isError,
  } = useGetSessions({
    search: debouncedSearch || undefined,
    start: 0,
    limit: maxVisibleSessions,
    statusId: SCHEDULED_STATUS_SESSION,
  });

  const allSessions = filteredSessions?.sessions ?? [];

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen);
    if (!isOpen) {
      setSearch("");
    }
  }

  function handleSelect(session: CommitteeSession) {
    setSelectedSession(session);
    onChange?.(String(session.committeeSessionId));
    handleOpenChange(false);
  }

  return {
    open,
    search,
    allSessions,
    selectedSession,
    hasTypedSearch: search.trim().length > 0,
    isLoadingSessions: isLoading,
    isSessionsError: isError,
    setSearch,
    handleOpenChange,
    handleSelect,
  };
}
