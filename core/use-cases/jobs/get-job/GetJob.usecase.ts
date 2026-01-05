import { JobRepository } from "@/core/ports/job.repository";
import { JobDetail } from "@/core/domain/entities/jobDetail";

export class GetJobById {

    constructor(private repository: JobRepository){}

    async execute(
        getToken: () => Promise<string | null>,
        id: string): Promise<JobDetail> {
        const data = await this.repository.getJobById(getToken, id);
        return data;
    }


}