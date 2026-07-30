import { useParams } from "next/navigation";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { CASE_DETAIL_TABS } from "./_api/types";
import { CaseConversationsTab } from "./detail-tabs/conversations";
import { CaseDictamenTab } from "./detail-tabs/dictamen";
import { CaseDocumentsTab } from "./detail-tabs/documents";
import { CaseLogbookTab } from "./detail-tabs/logbook";
import { CaseSessionTab } from "./detail-tabs/session";
import { CaseSignaturesTab } from "./detail-tabs/signatures";
import { CaseSummaryTab } from "./detail-tabs/summary";

interface CaseDetailTabsProps {
  /** The currently active tab value */
  value: string;
  /** Callback fired when the user selects a different tab */
  onValueChange: (value: string) => void;
}

/**
 * Tab navigation container for the committee case detail view.
 * Renders a list of tabs from centralized definitions and their corresponding content panels.
 */
export function CaseDetailTabs({ value, onValueChange }: CaseDetailTabsProps) {
  const { caseId } = useParams<{ caseId: string }>();
  return (
    <Tabs
      value={value}
      onValueChange={onValueChange}
      className="flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      {/* Tab list rendered from centralized tab definitions (CASE_DETAIL_TABS) */}
      <TabsList className="self-start">
        {CASE_DETAIL_TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {/* Summary tab — overview: case info, analyst conclusion, arrangement data, participants, quotes */}
      <TabsContent value="resumen" className="mt-4">
        <CaseSummaryTab />
      </TabsContent>

      {/* Session tab — committee session details, participant list, and session metadata */}
      <TabsContent value="sesion" className="mt-4">
        <CaseSessionTab />
      </TabsContent>

      {/* Opinion tab — dictamen (legal/financial opinion) documents and status */}
      <TabsContent value="dictamen" className="mt-4">
        <CaseDictamenTab />
      </TabsContent>

      {/* Documents tab — attached files and supporting documentation for the case */}
      <TabsContent value="documentos" className="mt-4">
        <CaseDocumentsTab caseId={Number(caseId)} />
      </TabsContent>

      {/* Signatures tab — digital signature status and approval workflow */}
      <TabsContent value="firmas" className="mt-4">
        <CaseSignaturesTab />
      </TabsContent>

      {/* Conversation tab — threaded discussion and comments among participants */}
      <TabsContent value="conversacion" className="mt-4">
        <CaseConversationsTab caseId={Number(caseId)} />
      </TabsContent>

      {/* Logs tab — audit trail and activity history for the case */}
      <TabsContent value="bitacoras" className="mt-4">
        <CaseLogbookTab />
      </TabsContent>
    </Tabs>
  );
}
