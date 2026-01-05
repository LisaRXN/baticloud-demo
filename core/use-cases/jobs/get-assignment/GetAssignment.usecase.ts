import { JobRepository } from "@/core/ports/job.repository";
import { Assignment } from "@/core/domain/entities/assigment";

export class GetAssignment {

    constructor(private repository: JobRepository){}

    async execute(
        getToken: () => Promise<string | null>,
        id: string): Promise<Assignment[]> {
        const data = await this.repository.getAssignment(getToken, id);
        return data;
    }


}