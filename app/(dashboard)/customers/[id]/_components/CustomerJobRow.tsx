import JobStatus from "@/components/status/JobStatus";
import { JobSummary } from "@/core/domain/entities/jobSummary";
import { shortFormat } from "@/core/utils/dateFormat";

interface CustomerJobRowProps {
  job: JobSummary;
}

const CustomerJobRow = ({ job }: CustomerJobRowProps) => {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 w-full">
      <div className="flex flex-col lg:flex-row gap-2 lg:gap-4 items-center lg:items-center">
        <h1 className="font-semibold text-sm">{job.title}</h1>
        <div className="flex gap-2 text-sm text-mygrey">
          <span>du {shortFormat(job.startDate)}</span>
          <span>au {shortFormat(job.endDate)}</span>
        </div>
      </div>
      <JobStatus status={job.status} type="job" />
    </div>
  );
};

export default CustomerJobRow;
