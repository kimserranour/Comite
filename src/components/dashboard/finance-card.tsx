import * as React from "react";
import { LucideIcon } from "lucide-react";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";

import { cn } from "@/helpers/cn";

function FinanceCards({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex w-full flex-wrap gap-4", className)} {...props} />
  );
}

function FinanceCard({
  className,
  ...props
}: React.ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn("flex flex-1 flex-row items-center gap-3 p-4", className)}
      {...props}
    />
  );
}

function FinanceCardIcon({
  icon: Icon,
  bg,
  fg,
}: {
  icon: LucideIcon;
  bg: string;
  fg: string;
}) {
  return (
    <div className={cn("h-fit rounded-xl p-2", bg)}>
      <Icon className={cn("size-6", fg)} />
    </div>
  );
}

function FinanceCardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-1 flex-col", className)} {...props} />;
}

function FinanceCardTitle({
  className,
  ...props
}: React.ComponentProps<typeof CardTitle>) {
  return <CardTitle className={cn("text-2xl", className)} {...props} />;
}

function FinanceCardDescription({
  className,
  ...props
}: React.ComponentProps<typeof CardDescription>) {
  return <CardDescription className={cn("", className)} {...props} />;
}

export {
  FinanceCards,
  FinanceCard,
  FinanceCardIcon,
  FinanceCardHeader,
  FinanceCardTitle,
  FinanceCardDescription,
};
