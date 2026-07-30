import { useEffect } from "react";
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

import { sleep } from "@/helpers/sleep";

import { ROLE_OPTIONS } from "../_api/catalogs";
import { useGetCommitteeParticipantById } from "../_api/use-get-committee-participant-id";
import { useUpdateCommitteeParticipant } from "../_api/use-update-committee-participant";

/** URL param to open the edit sheet */
export const EDIT_PARTICIPANT_OPEN_PARAM = "edit_open";
/** URL param carrying the participant ID to edit */
export const EDIT_PARTICIPANT_ID_PARAM = "participant_id";

/** Type ID for external participants */
const EXTERNAL_TYPE_ID = 2;

/** Zod schema for the edit form */
const editParticipantSchema = z.object({
  roleId: z.number(),
  name: z.string().optional(),
  email: z.string().email("Correo electrónico inválido").optional(),
});

type EditParticipantFormValues = z.infer<typeof editParticipantSchema>;

/** Default form values */
const defaultValues: EditParticipantFormValues = {
  roleId: 1,
  name: "",
  email: "",
};

/**
 * Sheet for editing an existing committee participant.
 * Controlled via URL search params (edit_open + participant_id).
 * Only external participants can have their name and email edited;
 * internal participants are read-only except for their role.
 */
export function EditParticipantDialog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const open = !!searchParams.get(EDIT_PARTICIPANT_OPEN_PARAM);
  const participantId = Number(searchParams.get(EDIT_PARTICIPANT_ID_PARAM));

  // Fetches the participant data by ID
  const { data: participant } = useGetCommitteeParticipantById({
    participantId,
  });

  // Determines if the participant is external (typeId === 2)
  const isExternal = participant?.type?.id === EXTERNAL_TYPE_ID;

  const form = useForm<EditParticipantFormValues>({
    resolver: zodResolver(editParticipantSchema),
    defaultValues,
  });

  // Populates the form with fetched participant data when available
  useEffect(() => {
    if (participant && open) {
      form.reset({
        roleId: participant.role.id,
        name: participant.name,
        email: participant.email,
      });
    }
  }, [participant, open]);

  const updateParticipant = useUpdateCommitteeParticipant();

  /**
   * Closes the sheet and clears URL params.
   * Uses sleep(0.2) before clearing the participant ID to avoid flash of stale data.
   */
  const handleClose = () => {
    setSearchParams((prev) => {
      prev.delete(EDIT_PARTICIPANT_OPEN_PARAM);
      return prev;
    });
    sleep(0.2).then(() => {
      setSearchParams((prev) => {
        prev.delete(EDIT_PARTICIPANT_ID_PARAM);
        return prev;
      });
      form.reset(defaultValues);
    });
  };

  /**
   * Submit handler with external participant validation.
   * External participants require name and email; internal participants only send the role.
   */
  const onSubmit = (values: EditParticipantFormValues) => {
    if (isExternal) {
      if (!values.name?.trim()) {
        form.setError("name", {
          message: "El nombre es requerido para participantes externos",
        });
        return;
      }
      if (!values.email?.trim()) {
        form.setError("email", {
          message: "El correo es requerido para participantes externos",
        });
        return;
      }
    }

    updateParticipant.mutate(
      {
        committeeParticipantId: participantId,
        roleId: values.roleId,
        // Only send name/email for external participants
        name: isExternal ? values.name : undefined,
        email: isExternal ? values.email : undefined,
      },
      { onSuccess: handleClose }
    );
  };

  // Returns null if no participant data is loaded yet
  if (!participant) return null;

  return (
    <Sheet
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) handleClose();
      }}
    >
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-lg">
        <SheetHeader className="shrink-0 border-b px-6 pt-6 pb-4">
          <SheetTitle>Editar participante</SheetTitle>
          {/* Description changes based on participant type */}
          <SheetDescription>
            {isExternal
              ? "Edita el rol, nombre o correo del participante externo."
              : "Edita el rol del participante interno."}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <Form {...form}>
            <form className="space-y-4">
              {/* Role selector — available for all participants */}
              <FormField
                control={form.control}
                name="roleId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rol</FormLabel>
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

              {/* Name and email fields — editable for external, read-only for internal */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre completo</FormLabel>
                    <FormControl>
                      {isExternal ? (
                        <Input
                          placeholder="Ingresa el nombre completo"
                          {...field}
                        />
                      ) : (
                        <Input value={field.value ?? ""} disabled readOnly />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo electrónico</FormLabel>
                    <FormControl>
                      {isExternal ? (
                        <Input
                          type="email"
                          placeholder="correo@ejemplo.com"
                          {...field}
                        />
                      ) : (
                        <Input
                          type="email"
                          value={field.value ?? ""}
                          disabled
                          readOnly
                        />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        <SheetFooter>
          <Button type="submit" onClick={form.handleSubmit(onSubmit)}>
            Guardar
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
