import { useState } from "react";
import { useGetUsers, User } from "@/services/users/useGetUsers";

import { useDebounce } from "@/hooks/useDebounce";

interface UseAddParticipantComboboxOptions {
  /** Callback fired when a user is selected */
  onChange?: (user: User) => void;
}

/** Maximum number of user results to display in the combobox dropdown */
const maxVisibleUsers = 8;

/**
 * Orchestrates the add-participant combobox logic.
 * Manages open/closed state, search text, debounced user search,
 * selected user state, and user selection handling.
 */
export function useAddParticipantCombobox(
  options: UseAddParticipantComboboxOptions = {}
) {
  const { onChange } = options;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Debounced search to avoid firing a request on every keystroke
  const debouncedSearch = useDebounce(search);

  // Fetches users matching the debounced search query, limited to 8 results
  const { getUsers } = useGetUsers({
    query: debouncedSearch || "",
    start: 0,
    limit: maxVisibleUsers,
  });

  const filteredUsers = getUsers?.data?.Users ?? [];

  /** Opens/closes the combobox popover and clears search when closing */
  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen);
    if (!isOpen) {
      setSearch("");
    }
  }

  /** Selects a user, fires onChange callback, and closes the popover */
  function handleSelect(user: User) {
    setSelectedUser(user);
    onChange?.(user);
    handleOpenChange(false);
  }

  return {
    open,
    search,
    filteredUsers,
    selectedUser,
    /** True when the user has typed at least one character — controls the empty state message */
    hasTypedSearch: search.trim().length > 0,
    isLoadingUsers: getUsers.isLoading,
    isUsersError: getUsers.isError,
    setSearch,
    handleOpenChange,
    handleSelect,
  };
}
