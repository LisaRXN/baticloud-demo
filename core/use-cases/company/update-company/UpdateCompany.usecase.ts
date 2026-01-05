import { GetTokenType } from "@/core/ports/customers.repository";
import { CompanyRepository } from '../../../ports/company.repository';
import { Company } from "@/core/domain/entities/company";

export class UpdateCompany {
    
    constructor(private repository: CompanyRepository) {}

    async execute(getToken: GetTokenType, credentials: Partial<Company>) {
        const data = await this.repository.updateCompany(getToken, credentials);
        return data;
    }


}