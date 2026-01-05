import { useTokenProvider } from "@/components/providers/token-provider";
import { QuoteDetail } from "@/core/domain/entities/quote";
import {
  approveQuoteFn,
  convertQuoteFn,
  deleteQuoteFn,
  duplicateQuoteFn,
  getQuotePDFFn,
  rejectQuoteFn,
  sendQuoteEmail,
  updateQuoteFn,
} from "@/core/infrastructure/gateways/quote.gateway";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { RefObject } from "react";
import { toast } from "sonner";

interface QuoteDropdownProps {
  quote: QuoteDetail;
  id: string;
  position?: string;
  ref: RefObject<HTMLDivElement | null>;
  className?: string;
}
const QuoteDropdown = ({
  quote,
  id,
  position = "-top-1/2 right-14",
  ref,
  className
}: QuoteDropdownProps) => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const router = useRouter();

  const canAccept = () => {
    const statusList = ["CONVERTED", "EXPIRED", "APPROVED"];
    return !statusList.includes(quote.status.toUpperCase());
  };

  const canReject = () => {
    const statusList = ["CONVERTED", "EXPIRED", "REJECTED"];
    return !statusList.includes(quote.status.toUpperCase());
  };

  const canDuplicate = () => {
    const statusList = ["EXPIRED", "REJECTED"];
    return !statusList.includes(quote.status.toUpperCase());
  };

  const canConvert = () => {
    return quote.status.toUpperCase() === "APPROVED";
  };

  const handleDownload = async () => {
    try {
      await getQuotePDFFn(getToken, id);
      toast.success("Le devis a été téléchargé !");
      queryClient.invalidateQueries({ queryKey: ["quotes"], exact: false });
    } catch {
      toast.error("Erreur lors du téléchargement");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteQuoteFn(getToken, id);
      toast.success("Le devis a été supprimé !");
      queryClient.invalidateQueries({ queryKey: ["quotes"], exact: false });
      router.push("/quotes");
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  };

  const handleApprove = async () => {
    try {
      await approveQuoteFn(getToken, id);
      toast.success("Le devis a été accepté !");
      queryClient.invalidateQueries({ queryKey: ["quote"], exact: false });
    } catch {
      toast.error("Erreur lors de l'acceptation");
    }
  };

  const handleReject = async () => {
    try {
      await rejectQuoteFn(getToken, id);
      toast.success("Le devis a été refusé !");
      queryClient.invalidateQueries({ queryKey: ["quote"], exact: false });
    } catch {
      toast.error("Erreur lors du refus");
    }
  };

  const handleCDuplicate = async () => {
    try {
      await duplicateQuoteFn(getToken, id);
      toast.success("Le devis a été dupliqué !");
      queryClient.invalidateQueries({ queryKey: ["quote"], exact: false });
    } catch {
      toast.error("Erreur lors de la duplication");
    }
  };

  const handleConvert = async () => {
    try {
      await convertQuoteFn(getToken, id);
      toast.success("Le devis a été converti !");
      queryClient.invalidateQueries({ queryKey: ["quote"], exact: false });
    } catch {
      toast.error("Erreur lors du refus");
    }
  };

  const handleEmail = async () => {
    try {
      await sendQuoteEmail(getToken, id);
      await updateQuoteFn(getToken, {...quote, status:"sent"}, id)
      toast.success("Le devis a été envoyé !");
      queryClient.invalidateQueries({ queryKey: ["quote"], exact: false });
    } catch {
      toast.error("Erreur lors de l'envoi");
    }
  };

  return (
    <div
      ref={ref}
      className={` z-50 absolute bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-md ${position}`}
    >
      {canAccept() && (
        <button
          type="button"
          onClick={() => handleApprove()}
          className={`flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer ${className}`}
        >
          <i className="fa-solid fa-check " />
          <p>Accepter le devis</p>
        </button>
      )}
      {canReject() && (
        <button
          type="button"
          onClick={() => handleReject()}
          className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
        >
          <i className="fa-solid fa-xmark " />
          <p>Refuser le devis</p>
        </button>
      )}
      {canDuplicate() && (
        <button
          type="button"
          onClick={() => handleCDuplicate()}
          className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
        >
          <i className="fa-solid fa-copy" />
          <p>Dupliquer le devis</p>
        </button>
      )}
      {canConvert() && (
        <button
          type="button"
          onClick={() => handleConvert()}
          className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
        >
          <i className="fa-solid fa-refresh " />
          <p>Convertir en intevention</p>
        </button>
      )}
      <button
        type="button"
        onClick={() => handleDownload()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-download " />
        <p>Télécharger en PDF</p>
      </button>
      <button
        type="button"
        onClick={() => handleEmail()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-envelope " />
        <p>Envoyer par mail</p>
      </button>
      <button
        type="button"
        onClick={() => handleDelete()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-trash " />
        <p>Supprimer le devis</p>
      </button>
    </div>
  );
};

export default QuoteDropdown;
