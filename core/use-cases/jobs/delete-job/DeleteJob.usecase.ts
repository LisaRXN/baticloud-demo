import { JobRepository } from "@/core/ports/job.repository";

export class DeleteJob {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    jobId: string
  ): Promise<boolean> {
    
    const response = await this.repository.deleteJob(getToken, jobId);

    if (!response) {
      throw new Error("Error deleting job");

    }
    return response;
  }
}
