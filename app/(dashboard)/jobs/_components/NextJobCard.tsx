import { JobSummary } from "@/core/domain/entities/jobSummary";
import { JobService } from "@/core/services/job.service";
import Image from "next/image";
import { useMemo } from "react";
type NextJobCardProps = {
  jobs: JobSummary[];
};

const NextJobCard = ({ jobs }: NextJobCardProps) => {
  const jobService = useMemo(() => new JobService(), []);
  const count = jobService.countNextMonthJobs(jobs);
  const percent = jobService.getNextMonthGrowth(jobs);


  return (
    <div className="w-full md:w-[290px] h-[200px] p-4 border border-zinc-300 rounded-xl flex flex-col items-start gap-2">
      <h1 className="font-bold text-lg">Interventions prévues</h1>
      <p className="text-mylightgray font-light">60 prochains jours</p>
      <div className="flex items-end justify-between w-full h-full">
        <div
          className={`flex items-center gap-2 ${
            percent > 0
              ? "bg-slate-100 text-mypurple"
              : "bg-orange-100 text-amber-600"
          } rounded-lg p-1.5`}
        >
          <Image
            src={percent > 0 ? "/img/icons/high.png" : "/img/icons/low.png"}
            alt={"monthly growth"}
            width={20}
            height={10}
          />
          <span className="font-bold">{percent}%</span>
        </div>{" "}
        <span className="font-bold leading-[1] text-[40px]">{count}</span>
      </div>
    </div>
  );
};

export default NextJobCard;
