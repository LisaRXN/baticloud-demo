import { Assignment, AssignmentList } from "../domain/entities/assigment";
import { Job } from '../domain/entities/job';
import { JobDetail } from "../domain/entities/jobDetail";
import { JobSummary } from "../domain/entities/jobSummary";
import { GetTokenType, SortDirection } from "./customers.repository";

export interface JobResponse {
  data: JobSummary[];
  nextCursor: string | null;
  hasNext: boolean;
  size: number;
}

export enum JobSortField {
  JOB_NUMBER = "JOB_NUMBER",
  TITLE = "TITLE",
  STATUS = "STATUS",
  START_DATE = "START_DATE",
  CREATED_AT = "CREATED_AT"
}


export interface GetJobsParams {
  getToken: GetTokenType;
  cursor?: string | null;
  limit?: number;
  sortBy?: JobSortField;
  sortDir?: SortDirection;
  status?: string;
  q?: string;
  fromDate?: string;
  toDate?: string;
  customerId?: string;
  employeeId?: string;
}

export interface JobRepository {
  
  getJobs(params: GetJobsParams): Promise<JobResponse>;

  getJobById(getToken: GetTokenType, jobId: string): Promise<JobDetail>;

  createJob(
    getToken: GetTokenType,
    job: Partial<Job>
  ): Promise<JobDetail>;

    updateJob(
    getToken: GetTokenType,
    job: Partial<Job>,
    jobId: string
  ): Promise<JobDetail>;

  deleteJob(
    getToken: GetTokenType,
    jobId: string
  ): Promise<boolean>;

  getAssignment(getToken: GetTokenType, jobId: string): Promise<Assignment[]>;

  createAssignment(
    getToken: GetTokenType,
    jobId: string,
    credential: AssignmentList
  ): Promise<boolean>;

  updateAssignment(
    getToken: GetTokenType,
    jobId: string,
    credential: AssignmentList
  ): Promise<boolean>;

  deleteAssignment(
    getToken: GetTokenType,
    jobId: string,
    customerId: string
  ): Promise<boolean>;

  // updateWorklog(
  //   getToken: GetTokenType,
  //   credential: Partial<Worklog>
  // ): Promise<Worklog | Response>;

  sendScheduledEmail(getToken: GetTokenType, id: string): Promise<void>;
  
  sendCompletedEmail(getToken: GetTokenType, id: string): Promise<void>;

}
