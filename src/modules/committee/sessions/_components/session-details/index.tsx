import { CaseReviewDrawer } from "./case-review-drawer";
import { SessionDetailHeader } from "./session-detail-header";
import { SessionDetailTabs } from "./session-detail-tabs";

export function SessionDetailsPage() {
  return (
    <>
      <SessionDetailHeader />
      <SessionDetailTabs />
      <CaseReviewDrawer />
    </>
  );
}
