/** Card data for operation information in PDF */
export interface DictamenPdfCard {
  assetType: string;
  assetDescription: string;
  invoiceValue: number;
  monthlyRent: number;
  termMonths: string;
  annualRate: string;
  residualValue: number;
  commission: string;
  initialPayment: number;
}

/** Props for all committee dictamen PDF components */
export interface DictamenPdfProps {
  folio: string;
  date: string;
  client: string;
  operationType: string;
  place: string;
  sessionNumber: string;
  analyst: string;
  cards: DictamenPdfCard[];
  status: "APROBADO" | "RECHAZADO";
  authorizationType: string;
  requiredSignatures: string;
  resultNote: string;
  conditionsText: string | string[];
  avals: Array<{ name: string; houseValue: string }>;
  lineEvaluation: string;
  authorizedFinalAmount: number;
  lineStatus: string;
  /** Signers (participants with IsSigner: true) */
  signers: Array<{
    name: string;
    role: string;
    type: string;
  }>;
  /** Whether this is a credit line operation — hides operation-specific fields in PDFs */
  isCreditLine: boolean;
}
