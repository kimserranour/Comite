import { useState } from "react";
import {
  AnalysisCaseCard,
  AnalysisCaseQuote,
} from "@/modules/risk-analysis/_api/types";
import { AnalysisCardsTable } from "@/modules/risk-analysis/_components/analysis-cards-table";
import { QuotationDetailsModal } from "@/modules/risk-analysis/_components/quotation-details-modal";
import { QuotationPreviewModal } from "@/modules/risk-analysis/_components/quotation-preview-modal";
import { QuotesTable } from "@/modules/risk-analysis/_components/quotes-table";
import { useParams } from "next/navigation";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";

/**
 * Displays the analysis cards and associated quotes for a committee case.
 * Only shown for standard cases; hidden for credit line cases.
 */
export function QuotesIncluded() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Modal open states for quote preview (PDF) and quote details
  const [previewQuoteId, setPreviewQuoteId] = useState<number | null>(null);
  const [detailsQuoteId, setDetailsQuoteId] = useState<number | null>(null);

  // Maps case cards to the format expected by AnalysisCardsTable
  const caseAnalysisCards: AnalysisCaseCard[] =
    caseDetail?.cards?.map((card) => ({
      id: card.cardId,
      folio: String(card.cardId) || "--",
      clientName: caseDetail.clientName || "",
      assetType: card.assetTypeName || "",
      amount: card.invoiceValue || 0,
      status: "--",
      hasWarning: false,
      warningMessage: "",
    })) || [];

  // Maps case cards to the format expected by QuotesTable
  const quotes: AnalysisCaseQuote[] =
    caseDetail?.cards?.map((card) => ({
      id: Number(card.quoteId),
      folio: String(card.quoteId),
      amount: card.invoiceValue || 0,
      term: card.paymentTerms || 0,
      productType: card.assetTypeName || "",
      cardId: card.cardId,
    })) || [];

  // Hides this section entirely for credit line cases (they don't use quotes)
  if (caseDetail?.isLineCredit) {
    return null;
  }

  return (
    <>
      {/* Table of analysis cards (assets) with status hidden */}
      <AnalysisCardsTable cards={caseAnalysisCards} showStatus={false} />

      {/* Modal for viewing quote PDF preview */}
      <QuotationPreviewModal
        open={previewQuoteId !== null}
        quoteId={previewQuoteId ?? 0}
        onClose={() => setPreviewQuoteId(null)}
      />

      {/* Modal for viewing quote details */}
      <QuotationDetailsModal
        open={detailsQuoteId !== null}
        quoteId={detailsQuoteId ?? 0}
        onClose={() => setDetailsQuoteId(null)}
      />

      {/* Table of quotes with actions to open PDF or details */}
      <QuotesTable
        quotes={quotes}
        onOpenPdf={setPreviewQuoteId}
        onOpenDetails={setDetailsQuoteId}
      />
    </>
  );
}
