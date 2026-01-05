import { GetTokenType } from "@/core/ports/customers.repository";
import { CompanyRepository } from '../../../ports/company.repository';

export class UploadLogo {
    
    constructor(private repository: CompanyRepository) {}

    async execute(getToken: GetTokenType, formData:FormData) {
        const data = await this.repository.uploadLogo(getToken, formData);
        return data;
    }


}