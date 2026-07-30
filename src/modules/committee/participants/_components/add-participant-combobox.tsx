import { User } from "@/services/users/useGetUsers";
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

import { useAddParticipantCombobox } from "./use-add-participant-combobox";

interface Props {
  /** Callback fired when a user is selected from the combobox */
  onChange?: (user: User) => void;
}

/**
 * A searchable combobox for selecting an existing platform user to add
 * as a committee participant. Searches by name or email.
 */
export function AddParticipantCombobox({ onChange }: Props) {
  const {
    open,
    search,
    filteredUsers,
    selectedUser,
    hasTypedSearch,
    isLoadingUsers,
    isUsersError,
    setSearch,
    handleOpenChange,
    handleSelect,
  } = useAddParticipantCombobox({
    onChange,
  });

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        {/* Button displays the selected user's name or a placeholder */}
        <Button
          variant="outline"
          role="combobox"
          size="sm"
          className="h-9 w-full justify-between text-sm font-normal"
        >
          <span className={cn(!selectedUser && "text-muted-foreground")}>
            {selectedUser
              ? `${selectedUser.Name} ${selectedUser.LastName}`
              : "Buscar por nombre o correo..."}
          </span>
          <ChevronsUpDownIcon className="text-muted-foreground ml-2 size-4 shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Buscar por nombre o correo..."
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {/* Empty state: prompts user to type before searching */}
            {!hasTypedSearch ? (
              <p className="text-muted-foreground py-6 text-center text-sm">
                Escribe para buscar usuarios
              </p>
            ) : isUsersError ? (
              /* Error state: failed to load users */
              <p className="text-destructive py-6 text-center text-sm">
                No se pudieron cargar los usuarios
              </p>
            ) : isLoadingUsers ? (
              /* Loading state: spinner while fetching */
              <CommandEmpty isLoading />
            ) : filteredUsers.length === 0 ? (
              /* No results found for the search query */
              <CommandEmpty>Sin resultados</CommandEmpty>
            ) : (
              /* User results list, limited to 8 results */
              <>
                <CommandGroup heading="Usuarios disponibles">
                  {filteredUsers.map((user) => (
                    <CommandItem
                      key={user.id}
                      value={String(user.id)}
                      onSelect={() => handleSelect(user)}
                    >
                      {/* Checkmark shown for the currently selected user */}
                      <CheckIcon
                        className={cn(
                          "mr-2 size-4",
                          user.id === selectedUser?.id
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      />
                      <div className="flex flex-col">
                        <span className="text-sm">
                          {user.Name} {user.LastName}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {user.Email}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
                {/* Note: results are capped at 8 for performance */}
                <p className="text-muted-foreground border-t px-3 py-2 text-xs">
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
