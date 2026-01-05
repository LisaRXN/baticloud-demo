import { JobRepository } from "@/core/ports/job.repository";

export class SendCompletedEmail {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<void> {
    const data = await this.repository.sendCompletedEmail(getToken, id);

    return data;
  }
}
