import { GetJobs } from "@/core/use-cases/jobs/get-jobs/GetJobs.usecase";
// import { HttpJobRepository } from "../http/http-job.repository";
import { Job } from "@/core/domain/entities/job";
import { CreateJob } from "@/core/use-cases/jobs/create-job/CreateJob.usecase";
import { GetJobById } from "@/core/use-cases/jobs/get-job/GetJob.usecase";
import { UpdateJob } from "@/core/use-cases/jobs/update-job/UpdateJob.usecase";
import { JobDetail } from "@/core/domain/entities/jobDetail";
import { DeleteJob } from "@/core/use-cases/jobs/delete-job/DeleteJob.usecase";
import { AssignmentList } from "@/core/domain/entities/assigment";
import { CreateAssignment } from "@/core/use-cases/jobs/create-assignment/CreateAssignment.usecase";
import { DeleteAssignment } from "@/core/use-cases/jobs/delete-assignment/DeleteAssignment.usecase";
import { GetAssignment } from "@/core/use-cases/jobs/get-assignment/GetAssignment.usecase";
import { GetJobsParams } from "@/core/ports/job.repository";
import { SendScheduledEmail } from "@/core/use-cases/jobs/send-completed-email/SendScheduledEmail.usecase";
import { SendCompletedEmail } from "@/core/use-cases/jobs/send-scheduled-email/SendCompletedEmail.usecase";
import { UpdateAssignment } from "@/core/use-cases/jobs/update-assigment/UpdateAssignment.usecase";
import { InMemoryJobRepository } from "../in-memory/in-memory-job.repository";

// const httprepository = new HttpJobRepository();
const repository = new InMemoryJobRepository();

export async function getJobsFn(params: GetJobsParams) {
  const usecase = new GetJobs(repository);
  return await usecase.execute(params);
}

export async function createJobFn(
  getToken: () => Promise<string | null>,
  credential: Partial<Job>
) {
  const usecase = new CreateJob(repository);
  return await usecase.execute(getToken, credential);
}

export async function deleteJobFn(
  getToken: () => Promise<string | null>,
  jobId: string
) {
  const usecase = new DeleteJob(repository);
  return await usecase.execute(getToken, jobId);
}

export async function updateJobFn(
  getToken: () => Promise<string | null>,
  credential: Partial<JobDetail>,
  jobId: string
) {
  const usecase = new UpdateJob(repository);
  return await usecase.execute(getToken, credential, jobId);
}

export async function getJobByIdFn(
  getToken: () => Promise<string | null>,
  id: string
) {
  const usecase = new GetJobById(repository);
  return await usecase.execute(getToken, id);
}

export async function createAssignmentFn(
  getToken: () => Promise<string | null>,
  jobId: string,
  credential: AssignmentList
) {
  const usecase = new CreateAssignment(repository);
  return await usecase.execute(getToken, jobId, credential);
}

export async function deleteAssignmentFn(
  getToken: () => Promise<string | null>,
  jobId: string,
  customerId: string
) {
  const usecase = new DeleteAssignment(repository);
  return await usecase.execute(getToken, jobId, customerId);
}

export async function getAssignmentFn(
  getToken: () => Promise<string | null>,
  id: string
) {
  const usecase = new GetAssignment(repository);
  return await usecase.execute(getToken, id);
}

export async function updateAssignmentFn(
  getToken: () => Promise<string | null>,
  jobId: string,
  credential: AssignmentList
) {
  const usecase = new UpdateAssignment(repository);
  return await usecase.execute(getToken, jobId, credential);
}

export async function sendScheduledEmailFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<void> {
  const usecase = new SendScheduledEmail(repository);
  return await usecase.execute(getToken, id);
}

export async function sendCompletedEmailFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<void> {
  const usecase = new SendCompletedEmail(repository);
  return await usecase.execute(getToken, id);
}
