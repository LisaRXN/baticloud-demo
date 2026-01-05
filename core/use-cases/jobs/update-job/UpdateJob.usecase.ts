import { JobRepository } from "@/core/ports/job.repository";
import { Job } from "@/core/domain/entities/job";
import { JobDetail } from "@/core/domain/entities/jobDetail";

export class UpdateJob {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    credential: Partial<Job>,
    jobId: string
  ): Promise<JobDetail> {
    const data = await this.repository.updateJob(getToken, credential, jobId);
    return data;
  }
}
