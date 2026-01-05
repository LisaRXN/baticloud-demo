export interface JobSummary {
  id: string;
  jobNumber: number;
  title: string;
  description: string;
  status: "DRAFT" | "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | string;
  customerId: string;
  customerName: string;
  startDate: string;
  endDate: string;
  scheduleLater: boolean;
  assignedUserCount: number;
  jobAddressCity: string;
  createdAt: string;
}
