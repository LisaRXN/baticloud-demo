import { useTokenProvider } from "@/components/providers/token-provider";
import { JobDetail } from "@/core/domain/entities/jobDetail";
import {
  deleteJobFn,
  sendCompletedEmailFn,
  sendScheduledEmailFn,
} from "@/core/infrastructure/gateways/job.gateway";
import { JobService } from "@/core/services/job.service";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RefObject } from "react";
import { toast } from "sonner";

interface JobDropdownProps {
  job: JobDetail;
  id: string;
  position?: string;
  ref: RefObject<HTMLDivElement | null>;
  className?: string;
}
const JobDropdown = ({
  job,
  id,
  position = "-top-1/2 right-14",
  ref,
  className,
}: JobDropdownProps) => {
  const { getToken } = useTokenProvider();
  const queryClient = useQueryClient();
  const router = useRouter();
  const jobService = new JobService();

  const isJobCompleted = jobService.isJobCompleted(job);

  const handleDelete = async () => {
    try {
      await deleteJobFn(getToken, id);
      toast.success("L'intervention a été supprimée !");
      queryClient.invalidateQueries({ queryKey: ["job"], exact: false });
      router.push("/quotes");
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  };

  const handleEmail = async () => {
    const sendFn = isJobCompleted ? sendCompletedEmailFn : sendScheduledEmailFn;
  
    try {
      await sendFn(getToken, id);
      toast.success("L'email a été envoyé !");
      queryClient.invalidateQueries({ queryKey: ["job"], exact: false });
    } catch {
      toast.error("Erreur lors de l'envoi");
    }
  };
  

  return (
    <div
      ref={ref}
      className={` z-50 absolute bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-md ${position} ${className}`}
    >
      <button
        type="button"
        onClick={() => handleEmail()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-envelope " />
        <p>Envoyer par mail</p>
      </button>
      <Link
        href={``}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-credit-card " />
        <p>Créer la facture</p>
      </Link>
      <button
        type="button"
        onClick={() => handleDelete()}
        className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        <i className="fa-solid fa-trash " />
        <p>Supprimer l{"'"}intervention</p>
      </button>
    </div>
  );
};

export default JobDropdown;
