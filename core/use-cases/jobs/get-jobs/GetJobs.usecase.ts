import { GetJobsParams, JobRepository } from "@/core/ports/job.repository";
import { JobResponse } from '../../../ports/job.repository';

export class GetJobs {

    constructor(private repository: JobRepository){}

    async execute(params: GetJobsParams): Promise<JobResponse> {
        const data = await this.repository.getJobs(params);
        return data;
    }


}