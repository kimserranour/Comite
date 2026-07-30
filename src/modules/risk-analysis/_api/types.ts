/** Analysis card shown in the case summary table */
export interface AnalysisCaseCard {
  id: number;
  folio: string;
  clientName: string;
  assetType: string;
  amount: number;
  status: string;
  hasWarning: boolean;
  warningMessage: string;
}

/** Quotation linked to an analysis case */
export interface AnalysisCaseQuote {
  id: number;
  folio: string;
  amount: number;
  term: number;
  productType: string;
  cardId: number;
}
