import { JobSummary } from "@/core/domain/entities/jobSummary";
import { JobService } from "@/core/services/job.service";
import { useMemo } from "react";
import OverviewStatus from "./OverviewStatus";

type JobOverviewCardProps = {
  jobs: JobSummary[];
};

const JobOverviewCard = ({ jobs }: JobOverviewCardProps) => {
  const jobService = useMemo(() => new JobService(), []);
  const counter = jobService.counterStatus(jobs);
  const jobStatus = jobService.getJobStatus();
  const statusCount = (status: string | undefined) => {
    if (!status) return 0;
    return counter[status] || 0;
  };

  return (
    <div className="w-full md:w-[290px] h-[200px] p-4 border border-zinc-300 rounded-xl flex flex-col items-start gap-1.5">
      <h1 className="font-bold text-lg">Vue d{"'"}ensemble</h1>
      {jobStatus.map((status, index) => (
        <OverviewStatus
          key={`status-${index}`}
          status={status}
          count={statusCount(status)}
        />
      ))}
    </div>
  );
};

export default JobOverviewCard;
