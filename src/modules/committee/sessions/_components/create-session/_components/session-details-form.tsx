import { forwardRef, useEffect, useImperativeHandle } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

import { cn } from "@/helpers/cn";

import {
  CLASSIFICATION_VALUES,
  mockSessionDetailsDefaultValues,
  SESSION_TYPE_VALUES,
  SESSION_TYPES,
} from "../_api/formatters";
import { type SessionDetailsValues } from "../_api/types";

/**
 * Zod schema for session details form validation.
 * Requires sessionType, classification, date, and time.
 * Conditionally requires meetingLink when sessionType is VIRTUAL.
 */
const sessionDetailsSchema = z
  .object({
    sessionType: z.number().min(1, "El tipo de sesion es requerido"),
    classification: z.boolean(),
    date: z.string().min(1, "La fecha es requerida"),
    time: z.string().min(1, "La hora es requerida"),
    meetingLink: z.string().optional(),
    folio: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.sessionType === SESSION_TYPE_VALUES.VIRTUAL && !data.meetingLink) {
      ctx.addIssue({
        code: "custom",
        message: "La liga de reunion es requerida para sesiones virtuales",
        path: ["meetingLink"],
      });
    }
  });

/** Exposed imperative handle for parent components to trigger validation */
export interface SessionDetailsFormRef {
  validate: () => Promise<boolean>;
}

/** Props for SessionDetailsForm */
interface SessionDetailsFormProps {
  defaultValues?: Partial<SessionDetailsValues>;
  onSubmit?: (values: SessionDetailsValues) => void;
  /** Callback fired on every form value change — used to feed the session summary sidebar */
  onValuesChange?: (values: SessionDetailsValues) => void;
  /**
   * When true, the form is waiting for session details to load.
   * The parent manages this state — once it flips to false, the form resets
   * with the loaded defaultValues (which are assumed to be fresh from the API).
   */
  isLoading?: boolean;
}

/**
 * SessionDetailsForm - Captures session type, classification, date, time, and optional meeting link.
 * Exposes a validate() method via ref for cross-component validation in CreateSessionForm.
 * Clears meetingLink when switching away from VIRTUAL session type.
 */
export const SessionDetailsForm = forwardRef<
  SessionDetailsFormRef,
  SessionDetailsFormProps
>(
  (
    {
      defaultValues = mockSessionDetailsDefaultValues,
      onSubmit,
      onValuesChange,
      isLoading = false,
    },
    ref
  ) => {
    const form = useForm<z.infer<typeof sessionDetailsSchema>>({
      resolver: zodResolver(sessionDetailsSchema, undefined, {
        raw: true,
      }),
      defaultValues,
      mode: "onSubmit",
    });

    // Expose validate() to parent via ref — triggers form validation and returns boolean
    useImperativeHandle(ref, () => ({
      validate: async () => {
        let isValid = false;
        await form.handleSubmit(() => {
          isValid = true;
        })();
        return isValid;
      },
    }));

    // Reset the form once when isLoading flips from true to false (session detail loaded).
    // The parent controls isLoading so the form only resets once the data is ready.
    useEffect(() => {
      if (!isLoading) {
        form.reset(defaultValues);
      }
    }, [isLoading]);

    // Watch sessionType to conditionally show meetingLink and reset it when type changes
    const sessionType = form.watch("sessionType");
    const isVirtual = sessionType === SESSION_TYPE_VALUES.VIRTUAL;

    // Propagate form values to parent on every change (for live session summary)
    useEffect(() => {
      const subscription = form.watch((values) => {
        onValuesChange?.(values as SessionDetailsValues);
      });
      return () => subscription.unsubscribe();
    }, [form, onValuesChange]);

    // Clear meetingLink when switching away from VIRTUAL (it becomes irrelevant)
    useEffect(() => {
      if (
        (sessionType === SESSION_TYPE_VALUES.PRESENCIAL ||
          sessionType === SESSION_TYPE_VALUES.EN_LINEA) &&
        form.getValues("meetingLink")
      ) {
        form.setValue("meetingLink", "");
      }
    }, [sessionType, form]);

    if (isLoading) {
      return (
        <div className="rounded-lg border bg-white p-4">
          <h3 className="mb-4 text-lg font-medium">Tipo de sesión</h3>
          <div className="space-y-4">
            <div className="grid w-full grid-cols-3 gap-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 rounded-lg" />
              ))}
            </div>
            <Skeleton className="h-9 w-40" />
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-9" />
              <Skeleton className="h-9" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-lg border bg-white p-4">
        <h3 className="mb-4 text-lg font-medium">Tipo de sesión</h3>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit ?? (() => {}))}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="sessionType"
              /** Session type selector - visual card buttons with icons */
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="grid w-full grid-cols-3 gap-2">
                      {SESSION_TYPES.map((type) => {
                        const Icon = type.icon;
                        const isSelected = field.value === type.value;
                        return (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => field.onChange(type.value)}
                            className={cn(
                              "flex flex-col items-center justify-center gap-1.5 rounded-lg border py-3 transition-all",
                              isSelected
                                ? "border-primary bg-primary/5 ring-primary ring-1"
                                : "border-border hover:border-primary/50 hover:bg-muted/50"
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-8 w-8",
                                isSelected
                                  ? "text-primary"
                                  : "text-muted-foreground"
                              )}
                            />
                            <span
                              className={cn(
                                "mt-2 text-xs font-medium",
                                isSelected ? "text-primary" : "text-foreground"
                              )}
                            >
                              {type.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="classification"
              /** Classification radio group: Menor or Mayor */
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Clasificacion</FormLabel>
                  <FormControl>
                    <div className="flex gap-6">
                      <label className="flex cursor-pointer items-center gap-2">
                        <input
                          type="radio"
                          name={field.name}
                          checked={field.value === CLASSIFICATION_VALUES.MENOR}
                          onChange={() =>
                            field.onChange(CLASSIFICATION_VALUES.MENOR)
                          }
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-foreground text-sm">Menor</span>
                      </label>
                      <label className="flex cursor-pointer items-center gap-2">
                        <input
                          type="radio"
                          name={field.name}
                          checked={field.value === CLASSIFICATION_VALUES.MAYOR}
                          onChange={() =>
                            field.onChange(CLASSIFICATION_VALUES.MAYOR)
                          }
                          className="accent-primary h-4 w-4"
                        />
                        <span className="text-foreground text-sm">Mayor</span>
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Fecha</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="date"
                        className="h-9"
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Hora</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="time"
                        className="h-9"
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            </div>

            {isVirtual && (
              /** Meeting link - only rendered when session type is VIRTUAL */
              <FormField
                control={form.control}
                name="meetingLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Liga de reunion</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="url"
                        placeholder="https://ejemplo.com/reunion"
                        className="h-9"
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            )}
          </form>
        </Form>
      </div>
    );
  }
);
