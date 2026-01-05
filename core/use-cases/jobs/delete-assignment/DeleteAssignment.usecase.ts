import { JobRepository } from "@/core/ports/job.repository";

export class DeleteAssignment {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    jobId: string,
    customerId: string
  ): Promise<boolean> {
    
    const response = await this.repository.deleteAssignment(getToken, jobId, customerId);
    
    if (!response) {
      throw new Error("Error deleting assignment");
    
    }
    return response;
  }
}
