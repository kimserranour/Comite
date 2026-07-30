import { formatCurrency } from "@/helpers/formatters";
import { CreditCard } from "lucide-react";
import { useParams } from "next/navigation";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";

/** Props for the Field sub-component */
interface FieldProps {
  label: string;
  value: string | number | null | undefined;
  /** When true, the value is formatted as currency using formatCurrency */
  isCurrency?: boolean;
}

/**
 * Renders a single label-value pair for a form-like field.
 * Displays "—" when value is null or undefined.
 */
function Field({ label, value, isCurrency }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-muted-foreground text-xs">{label}</span>
      <span className="mb-4 text-sm font-medium">
        {value == null
          ? "—"
          : isCurrency
            ? formatCurrency(value as number)
            : value}
      </span>
    </div>
  );
}

/**
 * Displays arrangement (leasing) data for a committee case.
 * Shows asset details, rental terms, and financial figures.
 * Only rendered for non-credit-line cases; credit line data is shown separately.
 */
export function ArrangementData() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Extracts cards (assets) and avals (guarantors) from case detail
  const cards = caseDetail?.cards ?? [];
  const avals = caseDetail?.avals ?? [];
  // Determines if this is an individual (vs. group) case — affects aval display
  const isIndividual = caseDetail?.scope === "Individual";

  // True when there is at least one section of content to display
  const hasContent =
    (!caseDetail?.isLineCredit && cards.length > 0) ||
    avals.length > 0 ||
    !caseDetail?.isLineCredit;

  if (!hasContent) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-md border p-5 shadow-sm">
        {/* Arrangement section — hidden for credit line cases */}
        {!caseDetail?.isLineCredit && (
          <div>
            <div className="mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Datos del arrendamiento</h3>
            </div>
            <p className="text-muted-foreground text-xs">
              Información del bien y condiciones, visible en Comité sin
              recaptura.
            </p>

            {/* Renders one card block per asset (lease item) */}
            {cards.map((card, index) => (
              <div
                key={card.cardId ?? index}
                className="mt-4 rounded-lg border p-4 pt-4"
              >
                {/* Asset type and description — spans 3 columns */}
                <div className="mb-2 grid grid-cols-3 gap-x-8 border-b">
                  <Field
                    label="Tipo de bien"
                    value={card.assetTypeName ?? "—"}
                  />
                  <Field
                    label="Descripción del bien"
                    value={card.assetDescription ?? "—"}
                  />
                </div>

                {/* Financial terms — 4 columns */}
                <div className="grid grid-cols-4 gap-x-8">
                  <Field
                    label="Valor factura"
                    value={card.invoiceValue}
                    isCurrency
                  />
                  <Field label="Renta" value={card.rent} isCurrency />
                  <Field
                    label="Plazo"
                    value={
                      card.paymentTerms ? `${card.paymentTerms} meses` : "—"
                    }
                  />
                  <Field
                    label="Tasa anual"
                    value={card.rate ? `${card.rate}%` : "—"}
                  />
                  <Field
                    label="Residual"
                    value={card.residualValue}
                    isCurrency
                  />
                  <Field
                    label="Comisión"
                    value={card.commission ? `${card.commission}%` : "—"}
                  />
                  <Field
                    label="Pago inicial"
                    value={card.initialPayment}
                    isCurrency
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Credit line data + optional avals section */}
        {(avals.length > 0 || !caseDetail?.isLineCredit) && (
          <div className="mt-4 rounded-lg border p-4 pt-4">
            {/* Aval (guarantor) section — only shown for individual cases with avals */}
            {isIndividual && avals.length > 0 && (
              <div className="mb-4 border-b pb-4">
                <h4 className="mb-3 text-sm font-medium">Avales</h4>
                <div className="space-y-3">
                  {avals.map((aval, index) => (
                    <div
                      key={aval.avalId ?? index}
                      className="grid grid-cols-2 gap-x-8"
                    >
                      <Field label="Aval" value={aval.fullName} />
                      <Field
                        label="Valor propiedad del aval"
                        value={aval.houseValue}
                        isCurrency
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Credit line fields — hidden for credit line cases */}
            {!caseDetail?.isLineCredit && (
              <div className="grid grid-cols-3 gap-x-8">
                <Field
                  label="Línea de crédito"
                  value={caseDetail?.lineCreditFolio ?? "—"}
                />
                <Field
                  label="Monto línea"
                  value={caseDetail?.lineCreditAmount}
                  isCurrency
                />
                <Field
                  label="Disponible"
                  value={caseDetail?.lineCreditAvailable}
                  isCurrency
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
