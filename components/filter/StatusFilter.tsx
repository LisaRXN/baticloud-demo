import { JobService } from "@/core/services/job.service";
import { StatusService } from "@/core/services/status.service";

interface StatusFilterProps {
  sortingValue: string;
  setSortingValue: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
  type?: string;
}
const StatusFilter = ({
  sortingValue,
  setSortingValue,
  className,
  type,
}: StatusFilterProps) => {
  const jobService = new JobService();
  const statusService = new StatusService();

  const getOptions = () => {
    switch (type) {
      case "job":
        return jobService.getJobOptions();
      case "quote":
        return jobService.getQuoteOptions();
      case "invoice":
        return statusService.getInvoiceStatusOptions();

      default:
        return jobService.getQuoteOptions();
    }
  };

  return (
    <div
      className={`${className} border border-zinc-300 rounded-lg flex items-center gap-2 px-3 h-[45px] w-full lg:w-auto lg:flex-1`}
    >
      <i className="fa-solid fa-sliders" />
      <select
        value={sortingValue}
        onChange={(e) => {
          setSortingValue(e.target.value);
          console.log(e.target.value);
        }}
        className="flex-1 custom-select text-sm border-none focus:outline-none focus:none focus:none"
      >
        <option value="">Trier par statut</option>
        {getOptions().map((s, i) => (
          <option key={`option-${i}`} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StatusFilter;
