import { useTokenProvider } from "@/components/providers/token-provider";
import JobStatus from "@/components/status/JobStatus";
import { JobSummary } from "@/core/domain/entities/jobSummary";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import { deleteJobFn } from "@/core/infrastructure/gateways/job.gateway";
import { shortFormat } from "@/core/utils/dateFormat";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { Dispatch, useRef } from "react";
import { toast } from "sonner";

interface JobRowProps {
  index: number;
  job: JobSummary;
  setDropdownId: Dispatch<React.SetStateAction<string>>;
  dropdownId: string;
}

const JobRow = ({ index, job, dropdownId, setDropdownId }: JobRowProps) => {
  const { getToken } = useTokenProvider();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  useClickOutside(dropdownRef, () => setDropdownId(""));

  const handleDelete = async () => {
    setDropdownId("");
    try {
      await deleteJobFn(getToken, job.id);
      toast.success("L'intervention a été supprimée !");
      queryClient.invalidateQueries({ queryKey: ["jobs"], exact: false });
    } catch {
      toast.error("L'intervention n'a pas pu être supprimée");
    }
  };

  return (
    <tr
      className={`${
        index % 2 === 0 ? "bg-zinc-50" : ""
      } border-b border-zinc-300 hover:bg-zinc-200 transition-colors duration-200 my-auto divide-x-1 divide-zinc-100`}
    >
      <td className="px-2 py-3 text-sm font-semibold ">
        <Link
          href={`/jobs/${job.id}`}
          className="w-full h-full cursor-pointer flex items-center justify-start gap-4"
        >
          <div
            className={`w-[30px] h-[30px] rounded-full p-2 ${
              index % 2 === 0 ? "bg-white" : "bg-zinc-100"
            } flex items-center justify-center`}
          >
            <i className="fa-solid fa-user text-sm" />
          </div>
          {job.customerName}
        </Link>
      </td>
      <td className="hidden px-2 lg:table-cell py-3 text-sm font-semibold text-center">
        {job.jobNumber}
      </td>
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold">
        {job.title}
      </td>
      {job.startDate ? (
        <td className="hidden px-2 lg:table-cell py-3 text-sm font-semibold">
          {shortFormat(job.startDate.toString())}
        </td>
      ) : (
        <td></td>
      )}
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold text-mygrey">
        {job.jobAddressCity}
      </td>
      <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold">
        <JobStatus status={job.status} />
        {/* <span className={`${status?.bg} ${status?.color} px-2 py-1 rounded-xl`}>
          {status?.text}
        </span> */}
      </td>
      <td className="relative lg:table-cell px-2  py-3 font-semibold text-center cursor-pointer">
        {/* Dropdown menu for actions */}
        {dropdownId === job.id && (
          <div
            ref={dropdownRef}
            className="z-50 absolute -top-1/2 right-14 bg-white rounded-lg p-2.5 text-sm flex flex-col shadow-md "
          >
            <Link
              href={`/jobs/${job.id}`}
              className="flex items-center justify-start gap-2 whitespace-nowrap hover:bg-myviolet3 hover:font-semibold p-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <i className="fa-solid fa-pencil " />
              <p>Modifier l{"'"}intervention</p>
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
        )}
        <i
          onClick={() => setDropdownId(job.id)}
          className="fa-solid fa-ellipsis-vertical "
        />
      </td>
    </tr>
  );
};

export default JobRow;
