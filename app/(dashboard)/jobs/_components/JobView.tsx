import JobStatus from "@/components/status/JobStatus";
import CustomerFormTitle from "../../customers/new-customer/_components/CustomerFormTitle";
import { shortFormat } from "@/core/utils/dateFormat";
import Prestation from "../../_components/Prestation";
import { JobDetail } from "@/core/domain/entities/jobDetail";
import { useMaterial } from "@/core/hooks/use-materials";
import { useTokenProvider } from "@/components/providers/token-provider";
import { useDocuments } from "@/core/hooks/use-documents";
import { getDocumentFn } from "@/core/infrastructure/gateways/document.gateway";
import { toast } from "sonner";

interface JobProps {
  job: JobDetail;
}
const JobView = ({ job }: JobProps) => {
  const { getToken } = useTokenProvider();
  const { data: materials } = useMaterial(getToken, job.id);
  const { data: documents } = useDocuments(getToken, "jobs", job.id);

  const handleDownload = async (documentId: string, fileName: string) => {
    try {
      const entityType = "jobs";
      const entityId = job.id;
      await getDocumentFn({
        getToken,
        entityType,
        entityId,
        documentId,
        fileName,
      });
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
            <JobStatus status={job?.status} />
          </div>
          <div className="flex flex-col gap-2 text-sm w-full">
            <p className="font-bold">{job.title}</p>
            <p className="">{job.description}</p>
            {job.startDate && (
              <p>Date de début : {shortFormat(job.startDate)}</p>
            )}
            {job.endDate && <p>Date de fin : {shortFormat(job.endDate)}</p>}
          </div>
        </div>
        {/* ---------- Contact ---------- */}
        <div className="flex flex-col w-full items-start gap-4 p-5 h-full">
          <CustomerFormTitle title="Equipe" icon="fa-home" />
          <div className="flex flex-col gap-2 text-sm">
            {job.assignedUsers?.map((u) => (
              <p key={u.userId}>
                {u.firstName} {u.lastName}
              </p>
            ))}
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
        {materials && materials?.length > 0 ? (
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
            {materials?.map((l, i) => (
              <Prestation
                key={l.id}
                prestation={l}
                index={i}
                length={materials.length}
              />
            ))}
          </table>
        ) : (
          <p className="text-sm">
            Aucun produit/service enregistré pour cette intervention
          </p>
        )}
      </div>
      <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
      {/* ---------- Adresse ---------- */}
      <div className="p-5 flex flex-col gap-4">
        <CustomerFormTitle title="Adresse de l'intervention" icon="fa-home" />
        <div className="flex flex-col gap-2 text-sm">
          {job.jobAddressStreet && <p>{job.jobAddressStreet}</p>}
          <div className="flex gap-2">
            {job.jobAddressPostalCode && <p>{job.jobAddressPostalCode}</p>}
            {job.jobAddressCity && <p>- {job.jobAddressCity}</p>}
          </div>
          {job.jobAddressCountry && <p>{job.jobAddressCountry}</p>}
        </div>
      </div>
      <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
      <div className="p-5 flex flex-col gap-4">
        <CustomerFormTitle title="Facturation" icon="fa-credit-card" />
        <p className="text-sm">
          Créer une facture lorsque l{"'"}intervention est terminée
        </p>
      </div>
      <hr className="w-full border-none h-[1px] bg-zinc-300"></hr>
      {/* ---------- Notes et pièces jointes ---------- */}
      <div className="p-5 flex flex-col gap-4">
        <CustomerFormTitle title="Notes et pièces jointes" icon="fa-pencil" />
        <div className="flex flex-col gap-2">
          {job.notes ? (
            <p className="text-sm">{job.notes}</p>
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

export default JobView;
