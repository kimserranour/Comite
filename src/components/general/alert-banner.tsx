import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  InfoIcon,
  XCircleIcon,
} from "lucide-react";

import { cn } from "@/helpers/cn";

type AlertBannerVariant = "info" | "warning" | "error" | "success";

interface AlertBannerProps {
  variant: AlertBannerVariant;
  message: string;
  icon?: React.ReactNode;
  className?: string;
}

const VARIANT_STYLES: Record<
  AlertBannerVariant,
  { container: string; text: string; icon: React.ReactNode }
> = {
  info: {
    container: "border-blue-200 bg-blue-50",
    text: "text-blue-700",
    icon: <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />,
  },
  warning: {
    container: "border-amber-200 bg-amber-50",
    text: "text-amber-700",
    icon: (
      <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
    ),
  },
  error: {
    container: "border-rose-200 bg-rose-50",
    text: "text-rose-700",
    icon: <XCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />,
  },
  success: {
    container: "border-emerald-200 bg-emerald-50",
    text: "text-emerald-700",
    icon: (
      <CheckCircle2Icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
    ),
  },
};

export function AlertBanner({
  variant,
  message,
  icon,
  className,
}: AlertBannerProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div className={cn("rounded-md border p-4", styles.container, className)}>
      <div className="flex items-start gap-3">
        {icon ?? styles.icon}
        <p className={cn("text-sm", styles.text)}>{message}</p>
      </div>
    </div>
  );
}
