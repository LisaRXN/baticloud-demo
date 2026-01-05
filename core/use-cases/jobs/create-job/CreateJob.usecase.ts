import { JobRepository } from "@/core/ports/job.repository";
import { Job } from "@/core/domain/entities/job";
import { JobDetail } from "@/core/domain/entities/jobDetail";

export class CreateJob {

    constructor(private repository: JobRepository){}

    async execute(
        getToken: () => Promise<string | null>,
        credential: Partial<Job>): Promise<JobDetail> {
        const data = await this.repository.createJob(getToken, credential);
        return data;
    }


}