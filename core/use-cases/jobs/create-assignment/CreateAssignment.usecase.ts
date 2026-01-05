import { JobRepository } from "@/core/ports/job.repository";
import { AssignmentList } from "@/core/domain/entities/assigment";

export class CreateAssignment {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    jobId: string,
    credential: AssignmentList
  ): Promise<boolean> {
    const data = await this.repository.createAssignment(
      getToken,
      jobId,
      credential
    );
    return data;
  }
}
