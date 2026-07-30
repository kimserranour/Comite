import { cn } from "@/helpers/cn";

interface StepIndicatorProps {
  statusId: number;
}

export function StepIndicator({ statusId }: StepIndicatorProps) {
  const COMMITTEE_STEPS = [
    "Pendiente de sesión",
    "En sesión",
    "Pendiente dictamen",
    "En firma",
    "Resuelto",
    "Entregado",
  ] as const;

  const currentStep = statusId >= 1 && statusId <= 6 ? statusId : 1;

  return (
    <div className="flex items-center justify-between">
      {COMMITTEE_STEPS.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep; // Steps before the current one
        const isCurrent = stepNumber === currentStep; // The active step

        return (
          <div key={step} className="flex flex-1 items-center">
            {/* Circle with step number or checkmark if completed */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold",
                  // Completed: filled black circle with checkmark
                  isCompleted && "border-black bg-black text-white",
                  // Current: white circle with black border and number
                  isCurrent && "border-black bg-white text-black",
                  // Upcoming: gray circle, muted text
                  !isCompleted &&
                    !isCurrent &&
                    "border-slate-300 bg-white text-slate-400"
                )}
              >
                {isCompleted ? <span>✓</span> : <span>{stepNumber}</span>}
              </div>

              {/* Step label below the circle */}
              <span
                className={cn(
                  "mt-2 text-center text-xs leading-tight",
                  isCurrent && "font-semibold text-black",
                  isCompleted && "text-black",
                  !isCompleted && !isCurrent && "text-slate-400"
                )}
              >
                {step}
              </span>
            </div>

            {/* Connector line between steps — black if completed, gray if not */}
            {index < COMMITTEE_STEPS.length - 1 && (
              <div
                className={cn(
                  "mb-6 h-0.5 flex-1",
                  isCompleted ? "bg-black" : "bg-slate-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
