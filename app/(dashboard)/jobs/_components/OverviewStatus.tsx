import { JobService } from "@/core/services/job.service";
import { useMemo } from "react";

interface OverviewStatusProps {
  status: string ;
  count: number;
}

const OverviewStatus = ({ status, count }: OverviewStatusProps) => {
  
    const jobService = useMemo(() => new JobService(), []);
    const customStatus = jobService.statusConfigFunction(status);
  
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={`rounded-full h-2 w-2 ${customStatus.bgDark}`}></span>
      <p>{customStatus.text}</p>
      <span>{`(${count})`}</span>
    </div>
  );
};

export default OverviewStatus;
