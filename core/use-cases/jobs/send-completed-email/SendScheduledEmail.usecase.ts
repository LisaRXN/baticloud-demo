import { JobRepository } from "@/core/ports/job.repository";

export class SendScheduledEmail {
  constructor(private repository: JobRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<void> {
    const data = await this.repository.sendScheduledEmail(getToken, id);

    return data;
  }
}
