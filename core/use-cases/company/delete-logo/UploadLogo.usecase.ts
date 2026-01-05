import { GetTokenType } from "@/core/ports/customers.repository";
import { CompanyRepository } from '../../../ports/company.repository';

export class DeleteLogo {
    
    constructor(private repository: CompanyRepository) {}

    async execute(getToken: GetTokenType) {
        const data = await this.repository.deleteLogo(getToken);
        return data;
    }


}