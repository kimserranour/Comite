import {
  moduleCommitteeCasesId,
  moduleCommitteeId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { RESOLUTION_BADGE_STYLES } from "@/modules/committee/_api/formatters";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";
import { COMMITTEE_STATUS_IDS } from "../../_api/use-update-committee-case-status";
import { useUpdateCaseResolution } from "./_api/use-update-case-resolution";

/** Available resolution options for case outcomes */
const RESOLUTION_OPTIONS = [
  { value: "1", label: "Autorizado" },
  { value: "2", label: "No autorizado" },
  { value: "3", label: "Rechazado" },
  { value: "4", label: "Condicionado" },
  { value: "5", label: "Cancelado" },
] as const;

/**
 * Resolution types that require a mandatory message field.
 * When any of these are selected, the message textarea becomes required.
 */
const REQUIRES_MESSAGE = ["2", "3", "4", "5"] as const;

/**
 * Zod schema for case resolution form validation.
 * Validates that message is provided when resolution requires it.
 */
const caseResolutionSchema = z
  .object({
    resolution: z.enum(["1", "2", "3", "4", "5"]),
    message: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (
      REQUIRES_MESSAGE.includes(
        data.resolution as (typeof REQUIRES_MESSAGE)[number]
      )
    ) {
      if (!data.message || data.message.trim() === "") {
        ctx.addIssue({
          code: "custom",
          message: "El mensaje es obligatorio para esta resolución",
          path: ["message"],
        });
      }
    }
  });

/** TypeScript type inferred from the case resolution schema */
type CaseResolutionFormValues = z.infer<typeof caseResolutionSchema>;

/**
 * Maps backend resolution IDs to form values (string IDs).
 * Used to initialize the form with the case's existing resolution.
 * Defaults to "1" (Autorizado) if resolution is null or not recognized.
 */
function mapResolutionToFormValue(
  resolution: number | null
): CaseResolutionFormValues["resolution"] {
  if (resolution === null) return "1";
  return String(resolution) as CaseResolutionFormValues["resolution"];
}

/**
 * Case resolution form component.
 * Handles resolution selection, message input, and additional info.
 * Fetches case details directly from the API using caseId from URL params.
 */
export function CaseResolutionCard() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });
  const updateResolution = useUpdateCaseResolution();

  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeCasesId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  const form = useForm<CaseResolutionFormValues>({
    resolver: zodResolver(caseResolutionSchema),
    defaultValues: {
      resolution: mapResolutionToFormValue(
        caseDetail?.resolutionStatus?.id ?? null
      ),
      message: caseDetail?.resolutionComment ?? "",
    },
  });

  // Watch form values to conditionally render fields
  const resolution = form.watch("resolution");

  /**
   * Handle form submission.
   * Calls the mutation API to save the resolution, then notifies parent.
   */
  const onSubmit = (values: CaseResolutionFormValues) => {
    const comment = [values.message].filter(Boolean).join("\n");

    updateResolution.mutate({
      committeeCaseId: caseDetail?.committeeCaseId ?? 0,
      resolution: values.resolution,
      comment,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Card className="relative shadow-sm">
          <CardHeader>
            <div className="flex items-start justify-between gap-4 pr-16">
              <div>
                <CardTitle className="text-lg font-semibold">
                  Resolución del caso
                </CardTitle>
                <CardDescription className="text-muted-foreground text-sm">
                  Define la resolución oficial del caso antes de generar el
                  dictamen.
                </CardDescription>
              </div>
            </div>
            {/* Status badge - uses RESOLUTION_BADGE_STYLES by resolution id */}
            <div className="absolute top-6 right-6">
              <Badge
                className={
                  caseDetail?.resolutionStatus?.id
                    ? RESOLUTION_BADGE_STYLES[caseDetail.resolutionStatus.id]
                    : "border-slate-200 bg-slate-100 text-slate-800"
                }
              >
                Resolución:{" "}
                {caseDetail?.resolutionStatus?.name?.toLowerCase() ??
                  "sin dato"}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Resolution selector - occupies 1/4 of the grid */}
            <div className="grid grid-cols-4 gap-4">
              <FormField
                control={form.control}
                name="resolution"
                render={({ field }) => (
                  <FormItem className="col-span-1">
                    <FormLabel>Resolución</FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={!canWrite}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Selecciona una resolución" />
                        </SelectTrigger>
                        <SelectContent>
                          {RESOLUTION_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Message field */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Condiciones y observaciones del comité
                    {REQUIRES_MESSAGE.includes(
                      resolution as (typeof REQUIRES_MESSAGE)[number]
                    ) && (
                      <span className="text-muted-foreground ml-1">
                        (obligatorio para {""}
                        {RESOLUTION_OPTIONS.find(
                          (o) => o.value === resolution
                        )?.label.toLowerCase() ?? resolution}
                        )
                      </span>
                    )}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Ingresa un mensaje de la resolución..."
                      rows={3}
                      disabled={!canWrite}
                    />
                  </FormControl>
                  <FormMessage />
                  {(caseDetail?.dictamenStatus?.id ?? 0) <
                    COMMITTEE_STATUS_IDS.EN_FIRMA && (
                    <AlertBanner
                      variant="warning"
                      message="Recuerda que la resolución del caso es un dato crítico y no podrá modificarse una vez generado el dictamen."
                      className="mt-2"
                    />
                  )}
                </FormItem>
              )}
            />

            {/* Form action buttons */}
            {canWrite && (
              <div className="flex items-start gap-3 pt-4">
                {/* Disable "Guardar resolución" after submission */}
                <Button
                  type="submit"
                  variant="outline"
                  disabled={
                    updateResolution.isPending ||
                    (caseDetail?.dictamenStatus?.id ?? 0) >=
                      COMMITTEE_STATUS_IDS.EN_FIRMA
                  }
                >
                  {updateResolution.isPending
                    ? "Guardando..."
                    : "Guardar resolución"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
