import { GetTokenType } from "@/core/ports/customers.repository";
import { CompanyRepository } from '../../../ports/company.repository';

export class GetCompanyLogo {
    
    constructor(private repository: CompanyRepository) {}

    async execute(getToken: GetTokenType) {
        const data = await this.repository.getCompanyLogo(getToken);
        return data;
    }


}