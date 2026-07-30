import { useState } from "react";
import { formatCurrency } from "@/helpers/formatters";
import { useGetCaseDetail } from "@/modules/committee/cases/_components/case-details/_api/use-get-case-detail";
import { AnalysisCaseQuote } from "@/modules/risk-analysis/_api/types";
import { QuotationDetailsModal } from "@/modules/risk-analysis/_components/quotation-details-modal";
import { QuotationPreviewModal } from "@/modules/risk-analysis/_components/quotation-preview-modal";
import { QuoteActionsMenu } from "@/modules/risk-analysis/_components/quote-actions-menu";
import { Download } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Card } from "@/components/ui/card";

import { CASE_REVIEW_ID_PARAM } from "../../cases-tab";

/**
 * Displays the quotes (cotizaciones) associated with a case in the session summary tab.
 * Shows each quote with a preview modal, details modal, and an actions menu.
 */
export function Quotes() {
  const [searchParams] = useSearchParams();
  const caseId = searchParams.get(CASE_REVIEW_ID_PARAM);

  // Modal open states for quote preview (PDF) and details
  const [previewQuoteId, setPreviewQuoteId] = useState<number | null>(null);
  const [detailsQuoteId, setDetailsQuoteId] = useState<number | null>(null);

  const getCaseDetail = useGetCaseDetail({ caseId: Number(caseId) });

  // Maps case cards to the quote format expected by the quotation components
  const quotesForCase: AnalysisCaseQuote[] =
    getCaseDetail.data?.cards.map((card) => ({
      id: Number(card.quoteId),
      folio: String(card.quoteId),
      amount: card.invoiceValue || 0,
      term: card.paymentTerms || 0,
      productType: card.assetTypeName || "",
      cardId: card.cardId,
    })) || [];

  // Returns null if no case is selected
  if (!caseId) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Section header */}
      <div className="flex items-center gap-2">
        <Download className="text-muted-foreground h-4 w-4" />
        <span className="text-sm font-medium">Cotizaciones</span>
      </div>

      {/* Empty state */}
      {quotesForCase.length === 0 ? (
        <div className="flex flex-col rounded border border-dashed px-5 py-8">
          <p className="text-muted-foreground text-center text-sm">
            No hay cotizaciones disponibles para este caso.
          </p>
        </div>
      ) : (
        /* Quote cards with actions menu, preview, and details modals */
        <div className="flex flex-col gap-2">
          {quotesForCase.map((quote) => (
            <Card
              key={quote.folio}
              className="flex flex-row items-center justify-between gap-3 px-4 py-3"
            >
              <div className="flex min-w-0 flex-col">
                <span className="text-sm font-medium">{quote.folio}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {quote.productType}
                </span>
                {quote.amount && (
                  <span className="text-muted-foreground text-xs">
                    {formatCurrency(quote.amount)}
                  </span>
                )}
              </div>

              {/* Modals for quote preview and details */}
              <QuotationPreviewModal
                open={previewQuoteId !== null}
                quoteId={previewQuoteId ?? 0}
                onClose={() => setPreviewQuoteId(null)}
              />
              <QuotationDetailsModal
                open={detailsQuoteId !== null}
                quoteId={detailsQuoteId ?? 0}
                onClose={() => setDetailsQuoteId(null)}
              />

              {/* Actions menu with preview and details options */}
              <QuoteActionsMenu
                quoteLabel={quote.folio}
                onOpenPdf={() => setPreviewQuoteId(quote.id)}
                onOpenDetails={() => setDetailsQuoteId(quote.id)}
              />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
