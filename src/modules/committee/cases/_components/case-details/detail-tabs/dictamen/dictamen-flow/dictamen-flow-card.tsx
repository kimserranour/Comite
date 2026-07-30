import { CircleCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Props for the EvaluationFlowCard component */
interface DictamenFlowCardProps {
  /** Step number (1-4) */
  number: number;
  /** Card title */
  title: string;
  /** Current status subtitle */
  status: string;
  /** Whether this step is completed */
  isCompleted: boolean;
  /** Additional hint text shown below status */
  hint?: string;
}

/**
 * Individual flow step card component.
 * Displays step number, title, completion status with checkmark and appropriate styling.
 */
export function DictamenFlowCard({
  number,
  title,
  status,
  isCompleted,
}: DictamenFlowCardProps) {
  return (
    <Card
      className={`flex flex-col ${
        isCompleted
          ? "border-emerald-200 bg-emerald-50/50"
          : "border-muted bg-muted/30"
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          {/* Step number with completion indicator */}
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
              isCompleted
                ? "bg-emerald-500 text-white"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {number}
          </div>
          {/* Step title */}
          <CardTitle
            className={`text-base ${
              isCompleted ? "text-emerald-700" : "text-muted-foreground"
            }`}
          >
            {title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col">
        {/* Status with conditional styling */}
        <div
          className={`flex items-center gap-2 text-sm ${
            isCompleted ? "text-emerald-600" : "text-muted-foreground"
          }`}
        >
          {isCompleted ? <CircleCheck className="h-5 w-5 shrink-0" /> : null}

          {status}
        </div>
      </CardContent>
    </Card>
  );
}
