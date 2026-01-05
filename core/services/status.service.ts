import { InvoiceStatusConfig } from "@/ui/config/invoice-status-config";
import { JobStatusConfig } from "@/ui/config/job-status.config";

export class StatusService {
  private jobSatusConfig = JobStatusConfig;
  private invoiceSatusConfig = InvoiceStatusConfig;

  getStatusName = (status: string, type: string) => {
    if (type == "job" || type == "quote") {
      return Object.values(this.jobSatusConfig).find(
        (s) => s.name == status.toUpperCase()
      )!;
    } else if (type == "invoice") {
      return Object.values(this.invoiceSatusConfig).find(
        (s) => s.name == status
      )!;
    }
  };

  getJobStatusOptions = () => {
    return Object.values(this.jobSatusConfig)
    .filter((_, index) => index <= 4)
    .map((s) => {
      return {
        value: s.name,
        label: s.text,
      };
    });
  };
  getQuoteStatusOptions = () => {
    return Object.values(this.jobSatusConfig)
    .filter((_, index) => index > 4)
    .map((s) => {
      return {
        value: s.name.toLowerCase(),
        label: s.text,
      };
    });
  };

  getInvoiceStatusOptions = () => {
    return Object.values(this.invoiceSatusConfig).map((s) => {
      return {
        value: s.name,
        label: s.text,
      };
    });
  };
}
