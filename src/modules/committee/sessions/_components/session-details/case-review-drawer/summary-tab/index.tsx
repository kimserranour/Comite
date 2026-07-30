import { Separator } from "@/components/ui/separator";

import { DictamenStatus } from "./dictamen-status";
import { InfoCards } from "./info-cards";
import { Quotes } from "./quotes";

export function SessionSummaryTab() {
  return (
    <div className="flex flex-col gap-4">
      <InfoCards />
      <Separator />
      <DictamenStatus />
      <Separator />
      <Quotes />
    </div>
  );
}
