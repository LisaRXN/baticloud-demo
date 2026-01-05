import JobStatus from "@/components/status/JobStatus";
import { QuoteDetail } from "../../../../core/domain/entities/quote";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import { shortFormat } from "@/core/utils/dateFormat";
import { useCustomer } from "@/core/hooks/use-customers";
import { useTokenProvider } from "@/components/providers/token-provider";
import Prestation from "../../_components/Prestation";
import { useDocuments } from "@/core/hooks/use-documents";
import { getDocumentFn } from "@/core/infrastructure/gateways/document.gateway";
import { toast } from "sonner";

interface QuoteProps {
  quote: QuoteDetail;
}
const QuoteView = ({ quote }: QuoteProps) => {
  const { getToken } = useTokenProvider();
  const { data: customer } = useCustomer(getToken, quote.customerId);
  const { data: documents } = useDocuments(getToken, "quotes", quote.id);

  const handleDownload = async (documentId: string, fileName:string) => {
    try {
      const entityType = "quotes";
      const entityId = quote.id;
      await getDocumentFn({ getToken, entityType, entityId, documentId, fileName });
    } catch {
      toast.error("Erreur lors du téléchargement");
    }
  };

  return (
    <div className="bg-white rounded-xl w-full border border-zinc-300">
      {/* ---------------- Informations Client ---------------- */}
      <div className="w-full grid lg:grid-cols-[1.5fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-zinc-300">
        {/* ---------- Intervention ---------- */}
        <div className="flex flex-col gap-4 p-5 w-full">
          <div className="flex items-center justify-between">
            <CustomerFormTitle
              title="Informations sur l'intervention"
              icon="fa-screwdriver-wrench"
            />
            {quote && <JobStatus status={quote?.status} />}
          </div>
          <div className="flex flex-col gap-2 text-sm w-full">
            <p className="font-bold">{quote.title}</p>
            <p className="">{quote.description}</p>
            {quote.quoteDate && (
              <p>
                Date d{"'"}émission : {shortFormat(quote.quoteDate)}
              </p>
            )}
            {quote.validUntil && (
              <p>
                Valide jusqu{"'"}au : {shortFormat(quote.validUntil)}
              </p>
            )}
          </div>
        </div>
        {/* ---------- Contact ---------- */}
        <div className="flex flex-col w-full items-start gap-4 p-5 h-full">
          <CustomerFormTitle title="Détails" icon="fa-home" />
          <div className="flex flex-col gap-4 text-sm">
            {customer && (
              <div className="flex flex-col gap-4 text-sm">
                <div>
                  <span className="font-semibold">Adresse</span>
                  <p>
                    {customer.addresses.find((a) => a.isDefault)?.addressLine1}
                  </p>
                  <p>{customer.addresses.find((a) => a.isDefault)?.city}</p>
                </div>
                <div>
                  <span className="font-semibold">Contact</span>
                  <p>
                    {customer.contacts.find((c) => c.isPrimary)?.firstName}{" "}
                    {customer.contacts.find((c) => c.isPrimary)?.lastName}
                  </p>
                  <p>
                    {customer.contacts.find((c) => c.isPrimary)?.mobile ??
                      customer.contacts.find((c) => c.isPrimary)?.phone}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>

      {/* ---------- Prestations ---------- */}
      <div className="p-5 flex flex-col gap-4">
        <CustomerFormTitle
          title="Description des prestations"
          icon="fa-toolbox"
        />
        {quote.lineItems ? (
          <table className="min-w-max w-full">
            <thead className="mb-4">
              <tr>
                <th className="lg:table-cell text-left py-2 text-[16px] font-bold">
                  Produit/Service
                </th>
                <th className="lg:table-cell text-center py-2 text-[16px] font-bold">
                  Qté
                </th>
                <th className="lg:table-cell text-center py-2 text-[16px] font-bold">
                  Prix unitaire
                </th>
                <th className="lg:table-cell text-center py-2 text-[16px] font-bold">
                  Total
                </th>
              </tr>
            </thead>
            {quote.lineItems.map((l, i) => (
              <Prestation
                key={`product-${i}`}
                prestation={l}
                index={i}
                length={quote.lineItems.length}
              />
            ))}
          </table>
        ) : (
          <p className="text-sm">
            Aucun produit/service enregistré pour ce devis
          </p>
        )}
      </div>
      <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
      {/* ---------- Notes et pièces jointes ---------- */}
      <div className="p-5 flex flex-col gap-4">
        <CustomerFormTitle title="Notes et pièces jointes" icon="fa-pencil" />
        <div className="flex flex-col gap-2">
          {quote.notes ? (
            <p className="text-sm">{quote.notes}</p>
          ) : (
            <p className="text-sm">
              Aucune note enregistrée pour cette intervention
            </p>
          )}
          {documents && documents?.length > 0 && (
            <div className="text-sm font-semibold mt-2">
              <p>Pièces jointes :</p>
            </div>
          )}
          <ul>
            {documents?.map((d) => (
              <li key={d.id} className="flex gap-2">
                <span>📎</span>
                <button
                  type="button"
                  onClick={() => handleDownload(d.id, d.fileName)}
                  className="text-sm underline cursor-pointer"
                >
                  {d.fileName}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default QuoteView;
