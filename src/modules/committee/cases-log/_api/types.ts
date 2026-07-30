/** KPI tab variants for the cases log module */
export type CommitteeCaseLogStatus = "CASES" | "TOTAL" | "TOTALCREDITLINE";

/** Response from GET /api/committeecase/statistics */
export interface CommitteeCaseStatisticsResponse {
  Count: number;
  TotalAmount: number;
  LineCreditTotalAmount: number;
}

/** Valid resolution status IDs for committee cases */
export type ResolutionStatusId = 1 | 2 | 3 | 4 | 5;

/** Segment filter type: a specific resolution status ID or "all" */
export type SegmentType = ResolutionStatusId | "all";
