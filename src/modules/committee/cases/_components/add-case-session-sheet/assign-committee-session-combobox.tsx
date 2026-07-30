import { formatDateTime } from "@/helpers/formatters";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/helpers/cn";

import { useAssignCommitteeSessionCombobox } from "./use-assign-committee-session-combobox";

interface Props {
  /** Callback fired when a session is selected, receiving the selected session ID as a string. */
  onChange?: (sessionId: string) => void;
}

/**
 * AssignCommitteeSessionCombobox
 *
 * A combobox-style popover that displays available committee sessions
 * filtered by a user-typed search term. Shows the session folio as
 * the primary label and the session type with scheduled date as secondary info.
 */
export function AssignCommitteeSessionCombobox({ onChange }: Props) {
  // All state and logic lives in the hook — this component is pure rendering.
  const {
    open,
    search,
    allSessions,
    selectedSession,
    hasTypedSearch,
    isLoadingSessions,
    isSessionsError,
    setSearch,
    handleOpenChange,
    handleSelect,
  } = useAssignCommitteeSessionCombobox({
    onChange,
  });

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      {/* Trigger button — shows selected session folio or placeholder text. */}
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          size="sm"
          className="h-7 w-full justify-between text-xs font-normal"
        >
          <span className={cn(!selectedSession && "text-muted-foreground")}>
            {selectedSession ? selectedSession.folio : "Seleccionar sesión..."}
          </span>
          <ChevronsUpDownIcon className="text-muted-foreground ml-2 size-3 shrink-0" />
        </Button>
      </PopoverTrigger>

      {/* Dropdown panel with search input and session list. */}
      <PopoverContent className="w-72 p-0" align="start">
        <Command shouldFilter={false}>
          {/* Search input — drives the hook's search state via setSearch. */}
          <CommandInput
            placeholder="Buscar por folio..."
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {/* Empty / loading / error states — shown before any search is typed. */}
            {!hasTypedSearch ? (
              // Prompt user to start typing when no search input yet.
              <p className="text-muted-foreground py-4 text-center text-xs">
                Escribe para buscar por folio
              </p>
            ) : isSessionsError ? (
              // API error when fetching sessions.
              <p className="text-destructive py-4 text-center text-xs">
                No se pudieron cargar las sesiones
              </p>
            ) : isLoadingSessions ? (
              // Loading spinner while sessions are being fetched.
              <CommandEmpty isLoading />
            ) : allSessions.length === 0 ? (
              // No matching sessions found for the current search term.
              <CommandEmpty>Sin resultados</CommandEmpty>
            ) : (
              <>
                {/* Session list — each item shows folio + type.name + scheduledAt. */}
                <CommandGroup heading="Sesiones disponibles">
                  {allSessions.map((session) => (
                    <CommandItem
                      key={session.committeeSessionId}
                      value={String(session.committeeSessionId)}
                      onSelect={() => handleSelect(session)}
                    >
                      {/* Checkmark — only visible on the currently selected session. */}
                      <CheckIcon
                        className={cn(
                          "mr-2 size-3.5",
                          session.committeeSessionId ===
                            selectedSession?.committeeSessionId
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      />
                      {/* Session label: folio (primary) + type.name + scheduledAt (secondary). */}
                      <div className="flex flex-col">
                        <span className="text-sm">{session.folio}</span>
                        <span className="text-muted-foreground text-xs">
                          {session.type.name} {" · "}{" "}
                          {formatDateTime(session.scheduledAt)}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
                {/* Footer note indicating the list is capped at 8 results. */}
                <p className="text-muted-foreground border-t px-3 py-2 text-[11px]">
                  Mostrando hasta 8 resultados.
                </p>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
