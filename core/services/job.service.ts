import { JobStatusConfig } from "@/ui/config/job-status.config";
import { JobSummary } from "../domain/entities/jobSummary";
import { JobDetail } from "../domain/entities/jobDetail";

export class JobService {
  private statusConfig = JobStatusConfig;

  counterStatus = (jobs: JobSummary[]): { [key: string]: number } => {
    const counter: { [key: string]: number } = {};

    jobs.forEach((j) => {
      const status = j.status;
      counter[status] = (counter[status] || 0) + 1;
    });
    return counter;
  };

  getJobStatus = () => {
    return Object.values(this.statusConfig)
      .filter((_, i) => i < 5)
      .map((s) => s.name)
      .filter(Boolean); // filtre les valeurs undefined
  };

  getAllStatus = () => {
    return Object.values(this.statusConfig)
      .map((s) => s.name)
      .filter(Boolean); // filtre les valeurs undefined
  };

  statusConfigFunction = (jobStatus: string) => {
    const status = Object.values(this.statusConfig).find(
      (s) => s.name == jobStatus.toUpperCase()
    )!;
    return status;
  };

  countNextMonthJobs = (jobs: JobSummary[]) => {
    const now = new Date();
    const inSixtyDays = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000);

    const count = jobs.filter((job) => {
      const startDate = new Date(job.startDate);
      return startDate >= now && startDate <= inSixtyDays;
    }).length;

    return count.toString().padStart(2, "0");
  };

  countLastMonthJobs = (jobs: JobSummary[]) => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const count = jobs.filter((job) => {
      const startDate = new Date(job.startDate);
      return startDate >= thirtyDaysAgo && startDate < now;
    }).length;

    return count.toString().padStart(2, "0");
  };

  getNextMonthGrowth = (jobs: JobSummary[]) => {
    const now = new Date();
    const thisMonth = now.getMonth(); // 0-11
    const thisYear = now.getFullYear();

    // Mois prochain
    let nextMonth = thisMonth + 1;
    let nextMonthYear = thisYear;
    if (nextMonth > 12) {
      nextMonth = 1; // janvier
      nextMonthYear = thisYear + 1;
    }

    // Comptage jobs ce mois
    const countThisMonth = jobs.filter((job) => {
      const d = new Date(job.createdAt);
      return d.getFullYear() === thisYear && d.getMonth() === thisMonth;
    }).length;

    // Comptage jobs mois prochain
    const countNextMonth = jobs.filter((job) => {
      const d = new Date(job.createdAt);
      return d.getFullYear() === nextMonthYear && d.getMonth() === nextMonth;
    }).length;

    // Évite division par zéro
    if (countNextMonth === 0) return countThisMonth > 0 ? 100 : 0;

    // Pourcentage
    return ((countThisMonth - countNextMonth) / countNextMonth) * 100;
  };

  getPathMonthGrowth = (jobs: JobSummary[]) => {
    const now = new Date();
    const thisMonth = now.getMonth(); // 0-11
    const thisYear = now.getFullYear();

    // Mois dernier
    let lastMonth = thisMonth - 1;
    let lastMonthYear = thisYear;
    if (lastMonth < 0) {
      lastMonth = 11; // décembre
      lastMonthYear = thisYear - 1;
    }

    // Comptage jobs ce mois
    const countThisMonth = jobs.filter((job) => {
      const d = new Date(job.startDate);
      return (
        d.getFullYear() === thisYear &&
        d.getMonth() === thisMonth &&
        job.status === "COMPLETED"
      );
    }).length;

    // Comptage jobs mois dernier
    const countLastMonth = jobs.filter((job) => {
      const d = new Date(job.startDate);
      return d.getFullYear() === lastMonthYear && d.getMonth() === lastMonth;
    }).length;

    // Évite division par zéro
    if (countLastMonth === 0) return countThisMonth > 0 ? 100 : 0;

    // Pourcentage
    return ((countThisMonth - countLastMonth) / countLastMonth) * 100;
  };

  getQuoteOptions = () => {
    return Object.values(JobStatusConfig)
      .filter((_, i) => i > 4)
      .map((s) => {
        return {
          value: s.name.toLocaleLowerCase(),
          label: s.text,
        };
      });
  };

  getJobOptions = () => {
    return Object.values(JobStatusConfig)
      .filter((_, i) => i < 4)
      .map((s) => {
        return {
          value: s.name,
          label: s.text,
        };
      });
  };

  isJobCompleted = (job:JobDetail) => {
    if(job.status === "COMPLETED"){
      return true;
    }else {
      return false;
    }
  }

  saveFilter = (
    search: string | null,
    sort: string | null,
    startDate: string | null,
    endDate: string | null
  ) => {
    if (search != null) {
      localStorage.setItem("job-search", search);
    }
    if (sort != null) {
      localStorage.setItem("job-sort", sort);
    }
    if (startDate != null) {
      localStorage.setItem("job-startDate", startDate);
    }
    if (endDate != null) {
      localStorage.setItem("job-endDate", endDate);
    }
  };
  
  loadFilter = () => {
    const search = localStorage.getItem("job-search");
    const sort = localStorage.getItem("job-sort");
    const startDate = localStorage.getItem("job-startDate");
    const endDate = localStorage.getItem("job-endDate");
    return { search, sort, startDate, endDate };
  };

  clearFilter() {
    localStorage.removeItem("job-search");
    localStorage.removeItem("job-sort");
    localStorage.removeItem("job-startDate");
    localStorage.removeItem("job-endDate");
  }
}
