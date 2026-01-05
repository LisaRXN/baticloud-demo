import { StatusService } from "@/core/services/status.service";

interface JobStatusProps {
  status: string;
  className?: string;
  type?: string;
}

const JobStatus = ({ status, className, type="job"}: JobStatusProps) => {
  const statusService = new StatusService();
  const customStatus = statusService.getStatusName(status, type);

  return (
    <div
      className={`${customStatus?.bg} ${customStatus?.color} ${className}  text-sm py-1 px-2 rounded-xl w-[100px] font-semibold text-center`}
    >
      <span> {customStatus?.text}</span>
    </div>
  );
};

export default JobStatus;
