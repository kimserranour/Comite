import { useEffect, useState } from "react";
import { User } from "@/services/users/useGetUsers";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useSearchParams } from "@/hooks/use-search-params";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { sleep } from "@/helpers/sleep";

import { ROLE_OPTIONS } from "../_api/catalogs";
import { useCreateCommitteeParticipant } from "../_api/use-create-committee-participant";
import { AddParticipantCombobox } from "./add-participant-combobox";

/** URL param key used to open this sheet */
export const ADD_PARTICIPANT_PARAM = "open";

/** Zod schema for the "create new" tab form */
const createParticipantSchema = z.object({
  fullName: z.string().min(1, "El nombre completo es requerido"),
  email: z.string().email("Correo electrónico inválido"),
  usualRole: z.number(),
});

/** Default form values */
const defaultValues: z.infer<typeof createParticipantSchema> = {
  fullName: "",
  email: "",
  usualRole: 1,
};

/**
 * Sheet for adding a new committee participant.
 * Two tabs: "Buscar existente" (search for a platform user) or "Crear nuevo" (register an external participant).
 * Sheet open state is controlled via URL search params.
 */
export function AddParticipantSheet() {
  const [searchParams, setSearchParams] = useSearchParams();
  const open = !!searchParams.get(ADD_PARTICIPANT_PARAM);

  // Active tab: "search" (find existing user) or "create" (register external)
  const [activeTab, setActiveTab] = useState<"search" | "create">("search");
  // Selected platform user when using the "search" tab
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  // Role assigned to the selected/created participant
  const [selectedRole, setSelectedRole] = useState<number>(1);

  const form = useForm<z.infer<typeof createParticipantSchema>>({
    resolver: zodResolver(createParticipantSchema),
    defaultValues,
  });

  /**
   * Closes the sheet and resets all local state.
   * Uses sleep(0.2) to clear URL params after the animation completes,
   * preventing flash of empty form on close.
   */
  const handleClose = () => {
    setSearchParams((prev) => {
      prev.delete(ADD_PARTICIPANT_PARAM);
      return prev;
    });
    sleep(0.2).then(() => {
      form.reset(defaultValues);
      setSelectedUser(null);
      setSelectedRole(1);
      setActiveTab("search");
    });
  };

  const createParticipant = useCreateCommitteeParticipant();

  /** Submit handler for the "create" tab — registers an external participant */
  const onSubmit = (values: z.infer<typeof createParticipantSchema>) => {
    createParticipant.mutate(
      {
        name: values.fullName,
        email: values.email,
        typeId: 2, // External participant
        roleId: values.usualRole,
      },
      { onSuccess: handleClose }
    );
  };

  // Reset form and state whenever the sheet is opened
  useEffect(() => {
    if (!open) return;
    form.reset(defaultValues);
    setSelectedUser(null);
    setSelectedRole(1);
    setActiveTab("search");
  }, [open]);

  return (
    <Sheet
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) handleClose();
      }}
    >
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-lg">
        <SheetHeader className="shrink-0 border-b px-6 pt-6 pb-4">
          <SheetTitle>Agregar participante</SheetTitle>
          <SheetDescription>
            Agrega un participante al catálogo para incluirlo en sesiones y
            firmas.
          </SheetDescription>
        </SheetHeader>

        {/* Tab switcher: "Buscar existente" or "Crear nuevo" */}
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "search" | "create")}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <TabsList className="mx-6 mt-4 grid w-auto grid-cols-2">
            <TabsTrigger value="search">Buscar existente</TabsTrigger>
            <TabsTrigger value="create">Crear nuevo</TabsTrigger>
          </TabsList>

          {/* Tab 1: Search for an existing platform user */}
          <TabsContent
            value="search"
            className="flex flex-1 flex-col px-6 py-4"
          >
            {/* User search combobox */}
            <AddParticipantCombobox
              onChange={(user) => setSelectedUser(user)}
            />

            {/* Selected user card with role selector — shown after a user is selected */}
            {selectedUser && (
              <div className="mt-4 flex items-center gap-3 rounded-lg border p-4">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    {selectedUser.Name} {selectedUser.LastName}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {selectedUser.Email}
                  </span>
                </div>

                {/* Role dropdown for the selected participant */}
                <Select
                  value={String(selectedRole)}
                  onValueChange={(v) => setSelectedRole(Number(v))}
                >
                  <SelectTrigger className="ml-auto">
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLE_OPTIONS.map((role) => (
                      <SelectItem key={role.value} value={String(role.value)}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <SheetFooter>
              {/* Add button disabled until a user is selected */}
              <Button
                type="button"
                disabled={!selectedUser}
                onClick={() => {
                  if (selectedUser) {
                    createParticipant.mutate(
                      {
                        typeId: 1, // Internal participant (platform user)
                        roleId: selectedRole,
                        userId: selectedUser.id,
                      },
                      { onSuccess: handleClose }
                    );
                  }
                }}
              >
                Agregar
              </Button>
            </SheetFooter>
          </TabsContent>

          {/* Tab 2: Register a new external participant */}
          <TabsContent
            value="create"
            className="flex flex-1 flex-col px-6 py-4"
          >
            <Form {...form}>
              <form
                className="flex flex-1 flex-col"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <div className="space-y-4">
                  {/* Full name field */}
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nombre completo </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ingresa el nombre completo"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email field */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Correo electrónico </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Usual role selector */}
                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="usualRole"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rol habitual</FormLabel>
                          <Select
                            value={String(field.value)}
                            onValueChange={(v) => field.onChange(Number(v))}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ROLE_OPTIONS.map((role) => (
                                <SelectItem
                                  key={role.value}
                                  value={String(role.value)}
                                >
                                  {role.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <SheetFooter>
                  <Button type="submit">Agregar</Button>
                </SheetFooter>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
