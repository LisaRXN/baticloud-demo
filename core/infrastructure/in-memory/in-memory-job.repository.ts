import { v4 as uuidv4 } from "uuid";
import { CustomerSummary } from "@/core/domain/entities/customerSummary";
import { JobAddress, JobDetail } from "@/core/domain/entities/jobDetail";
import {
  GetJobsParams,
  JobRepository,
  JobResponse,
  JobSortField,
} from "@/core/ports/job.repository";
import { JobSummary } from "@/core/domain/entities/jobSummary";
import { GetTokenType, SortDirection } from "@/core/ports/customers.repository";
import { Job } from "@/core/domain/entities/job";
import { Assignment, AssignmentList } from "@/core/domain/entities/assigment";
import { jobsMock } from "@/data/jobs.mock";
import { customersMock } from "../../../data/customers.mock";
import { usersMock } from "../../../data/users.mock";

export class InMemoryJobRepository implements JobRepository {
  private jobs: JobDetail[] = [];

  constructor(initalJobs: JobDetail[] = jobsMock) {
    this.jobs = [...initalJobs];
  }

  /* ----------------------------------
   Helpers
  ---------------------------------- */

  private toSummary(job: JobDetail): JobSummary {
    return {
      id: job.id,
      jobNumber: job.jobNumber,
      title: job.title,
      status: job.status,
      customerId: job.customer.id,
      customerName: job.customer.name,
      startDate: job.startDate,
      endDate: job.endDate,
      createdAt: job.createdAt,
      scheduleLater: job.scheduleLater,
      assignedUserCount: job.assignedUsers.length,
      description: job.description,
      jobAddressCity: job.jobAddressCity,
    };
  }

  /* ----------------------------------
   Queries
  ---------------------------------- */

  async getJobs(params: GetJobsParams): Promise<JobResponse> {
    const {
      getToken,
      limit = 20,
      cursor,
      q = "",
      status,
      fromDate,
      toDate,
      sortBy = JobSortField.CREATED_AT,
      sortDir = SortDirection.DESC,
    } = params;

    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    // Tri
    const sortedJobs = [...this.jobs].sort((a, b) => {
      let aVal: string | number = "";
      let bVal: string | number = "";
      switch (sortBy) {
        case JobSortField.TITLE:
          aVal = a.title;
          bVal = b.title;
          break;
        case JobSortField.START_DATE:
          aVal = new Date(a.startDate).getTime();
          bVal = new Date(b.startDate).getTime();
          break;
        case JobSortField.CREATED_AT:
        default:
          aVal = new Date(a.createdAt).getTime();
          bVal = new Date(b.createdAt).getTime();
          break;
      }
      return sortDir === SortDirection.ASC
        ? aVal > bVal
          ? 1
          : -1
        : aVal > bVal
        ? -1
        : 1;
    });

    const filtered = sortedJobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q.toLowerCase()) &&
        (!status || j.status === status) &&
        (!fromDate || j.startDate >= fromDate) &&
        (!toDate || j.endDate <= toDate)
    );

    // Pagination
    let startIndex = 0;
    if (cursor) {
      startIndex = filtered.findIndex((j) => j.id === cursor) + 1;
      if (startIndex < 0) startIndex = 0;
    }
    const paginated = filtered.slice(startIndex, startIndex + limit);
    const nextCursor = paginated.length
      ? paginated[paginated.length - 1].id
      : null;

    return {
      data: paginated.map(this.toSummary),
      nextCursor,
      hasNext: startIndex + limit < sortedJobs.length,
      size: paginated.length,
    };
  }

  async getJobById(getToken: GetTokenType, jobId: string): Promise<JobDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const job = this.jobs.find((j) => j.id === jobId);
    if (!job) throw new Error("Job not found");
    return structuredClone(job);
  }

  async createJob(
    getToken: GetTokenType,
    job: Partial<Job>
  ): Promise<JobDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const id = uuidv4();
    const customer = customersMock.find((c) => c.id === job.customerId);
    const assignedUsers = usersMock.filter((u) => job.assignedUserIds?.includes(u.id));
    const assignments: Assignment[] = (assignedUsers ?? []).map((user) => ({
      userId: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      assignedAt: new Date().toISOString(),
      assignedByName: "admin",
    }));

    const jobDetail: JobDetail = {
      id,
      jobNumber: this.jobs.length + 1,
      title: job.title || "Untitled",
      description: job.description || "",
      status: "DRAFT",
      customer: {
        id: customer?.id || "",
        name: customer?.name || "Unknown Customer",
        primaryAddress: job.jobAddressStreet || "",
        email: customer?.email || "",
        phone: customer?.phone || "",
        createdAt: new Date().toISOString(),
      } as CustomerSummary,
      assignedUsers: assignments || [],
      startDate: job.startDate || new Date().toISOString(),
      endDate: job.endDate || new Date().toISOString(),
      startTime: job.startTime || "",
      endTime: job.endTime || "",
      scheduleLater: job.scheduleLater || false,
      jobAddress: {
        id: uuidv4(),
        addressType: "primary",
        addressLine1: job.jobAddressStreet || "",
        city: job.jobAddressCity || "",
        postalCode: job.jobAddressPostalCode || "",
        country: job.jobAddressCountry || "",
        isDefault: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as JobAddress,
      jobAddressStreet: job.jobAddressStreet || "",
      jobAddressCity: job.jobAddressCity || "",
      jobAddressPostalCode: job.jobAddressPostalCode || "",
      jobAddressCountry: job.jobAddressCountry || "",
      notes: job.notes || "",
      internalNotes: job.internalNotes || "",
      createdAt: new Date().toISOString(),
      createdByName: "InMemory",
    };
    this.jobs.push(jobDetail);
    return structuredClone(jobDetail);
  }

  async updateJob(
    getToken: GetTokenType,
    job: Partial<Job>,
    jobId: string
  ): Promise<JobDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const index = this.jobs.findIndex((j) => j.id === jobId);
    if (index === -1) throw new Error("Job not found");

    const updated: JobDetail = {
      ...this.jobs[index],
      ...job,
      jobAddress: {
        ...this.jobs[index].jobAddress,
        addressLine1:
          job.jobAddressStreet || this.jobs[index].jobAddress.addressLine1,
        city: job.jobAddressCity || this.jobs[index].jobAddress.city,
        postalCode:
          job.jobAddressPostalCode || this.jobs[index].jobAddress.postalCode,
        country: job.jobAddressCountry || this.jobs[index].jobAddress.country,
        updatedAt: new Date().toISOString(),
      },
      jobAddressStreet:
        job.jobAddressStreet || this.jobs[index].jobAddressStreet,
      jobAddressCity: job.jobAddressCity || this.jobs[index].jobAddressCity,
      jobAddressPostalCode:
        job.jobAddressPostalCode || this.jobs[index].jobAddressPostalCode,
      jobAddressCountry:
        job.jobAddressCountry || this.jobs[index].jobAddressCountry,
    };

    this.jobs[index] = updated;
    return structuredClone(updated);
  }

  async deleteJob(getToken: GetTokenType, jobId: string): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const index = this.jobs.findIndex((j) => j.id === jobId);
    if (index === -1) return false;
    this.jobs.splice(index, 1);
    return true;
  }

  async getAssignment(
    getToken: GetTokenType,
    jobId: string
  ): Promise<Assignment[]> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const job = this.jobs.find((j) => j.id === jobId);
    return job ? structuredClone(job.assignedUsers) : [];
  }

  async createAssignment(
    getToken: GetTokenType,
    jobId: string,
    credential: AssignmentList
  ): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const job = this.jobs.find((j) => j.id === jobId);
    if (!job) return false;
    const now = new Date().toISOString();
    const assignments: Assignment[] = (credential.userIds ?? []).map((id) => ({
      userId: id,
      firstName: "John",
      lastName: "Doe",
      email: `${id}@example.com`,
      assignedAt: now,
      assignedByName: "Admin",
    }));
    job.assignedUsers.push(...assignments);
    return true;
  }

  async updateAssignment(
    getToken: GetTokenType,
    jobId: string,
    credential: AssignmentList
  ): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const job = this.jobs.find((j) => j.id === jobId);
    if (!job) return false;

    const now = new Date().toISOString();

    // Filtre les utilisateurs du mock qui correspondent aux ids
    const assignments: Assignment[] = (credential.userIds ?? [])
      .map((id) => {
        const user = usersMock.find((u) => u.id === id);
        if (!user) return null;
        return {
          userId: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          assignedAt: now,
        };
      })
      .filter((a): a is Assignment => a !== null);

    // Ajouter les assignments au job
    job.assignedUsers = [];
    job.assignedUsers.push(...assignments);

    return true;
  }

  async deleteAssignment(
    getToken: GetTokenType,
    jobId: string,
    customerId: string
  ): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const job = this.jobs.find((j) => j.id === jobId);
    if (!job) return false;
    job.assignedUsers = job.assignedUsers.filter(
      (a) => a.userId !== customerId
    );
    return true;
  }

  async sendScheduledEmail(getToken: GetTokenType, _id: string): Promise<void> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    console.log(_id, "Simulating sending scheduled email");
  }

  async sendCompletedEmail(getToken: GetTokenType, _id: string): Promise<void> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    console.log(_id, "Simulating sending completed email");
  }
}
