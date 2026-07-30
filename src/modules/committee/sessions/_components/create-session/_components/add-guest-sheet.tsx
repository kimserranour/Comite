import {
  PARTICIPANT_TYPE_OPTIONS,
  ROLE_OPTIONS,
} from "@/modules/committee/participants/_api/catalogs";
import { CreatedParticipant } from "@/modules/committee/participants/_api/types";
import { useCreateCommitteeParticipant } from "@/modules/committee/participants/_api/use-create-committee-participant";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

/** Type ID for external participants */
const EXTERNAL_PARTICIPANT_TYPE_ID = 2;

/** Zod schema for the add guest form */
const addGuestSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  email: z.string().email({ message: "Correo electrónico inválido" }),
  roleId: z.string().min(1, "El rol es requerido"),
  type: z.string().min(1, "El tipo es requerido"),
});

type AddGuestFormValues = z.infer<typeof addGuestSchema>;

interface AddGuestSheetProps {
  /** Whether the sheet is open */
  isOpen: boolean;
  /** Callback when the sheet open state changes */
  onOpenChange: (open: boolean) => void;
  /** Callback fired with the created participant after a successful submission */
  onAddGuestSuccess: (participant: CreatedParticipant) => void;
}

/**
 * Sheet for adding an external (non-platform) participant to a session.
 * Registers the guest via the create participant API and returns the result to the parent.
 */
export function AddGuestSheet({
  isOpen,
  onOpenChange,
  onAddGuestSuccess,
}: AddGuestSheetProps) {
  const form = useForm<AddGuestFormValues>({
    resolver: zodResolver(addGuestSchema),
    defaultValues: {
      name: "",
      email: "",
      roleId: "",
      type: "",
    },
  });

  const createParticipant = useCreateCommitteeParticipant();

  /** Closes the sheet and resets the form */
  const handleClose = () => {
    form.reset();
    onOpenChange(false);
  };

  /**
   * Submits the form: creates the participant via API, builds the domain object,
   * passes it to the parent callback, and closes the sheet.
   */
  const onSubmit = async (values: AddGuestFormValues) => {
    const roleIdNum = parseInt(values.roleId);
    const response = await createParticipant.mutateAsync({
      name: values.name,
      email: values.email,
      typeId: EXTERNAL_PARTICIPANT_TYPE_ID,
      roleId: roleIdNum,
    });

    // Determines if the participant can sign based on their type
    const canSign = values.type === "asistente" || values.type === "firmante";
    // Resolves the role label for display purposes
    const roleLabel =
      ROLE_OPTIONS.find((r) => r.value === roleIdNum)?.label ?? "";

    const createdParticipant: CreatedParticipant = {
      committeeParticipantId: response.CommitteeParticipantId,
      name: values.name,
      email: values.email,
      roleId: roleIdNum,
      type: values.type as "asistente" | "testigo" | "firmante",
      canSign,
      origin: "externo",
      role: roleLabel,
    };
    onAddGuestSuccess(createdParticipant);
    handleClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-lg">
        <SheetHeader className="shrink-0 border-b px-6 pt-6 pb-4">
          <SheetTitle>Agregar invitado externo</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="flex flex-col gap-5">
                {/* Full name field */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="flex flex-col gap-2">
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input placeholder="Nombre completo" {...field} />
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
                    <FormItem className="flex flex-col gap-2">
                      <FormLabel>Correo</FormLabel>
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

                {/* Role and type in a 2-column grid */}
                <div className="grid grid-cols-2">
                  {/* Role selector */}
                  <FormField
                    control={form.control}
                    name="roleId"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-2">
                        <FormLabel>Rol</FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccionar rol" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ROLE_OPTIONS.map((r) => (
                              <SelectItem
                                key={r.value}
                                value={r.value.toString()}
                              >
                                {r.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Participant type selector */}
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-2">
                        <FormLabel>Tipo</FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccionar tipo" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PARTICIPANT_TYPE_OPTIONS.map((t) => (
                              <SelectItem key={t.value} value={t.value}>
                                {t.label}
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
            </div>

            <SheetFooter className="bg-background shrink-0 border-t px-6 py-4">
              <Button type="submit" disabled={createParticipant.isPending}>
                Agregar
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
