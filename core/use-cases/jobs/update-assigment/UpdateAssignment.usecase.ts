import { AssignmentList } from "@/core/domain/entities/assigment";
import { JobRepository } from "@/core/ports/job.repository";

export class UpdateAssignment {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    jobId: string,
    credential: AssignmentList
  ): Promise<boolean> {
    const data = await this.repository.updateAssignment(
      getToken,
      jobId,
      credential
    );
    return data;
  }
}
