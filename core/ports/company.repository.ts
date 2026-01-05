import { Company } from "../domain/entities/company";
import { GetTokenType } from "./customers.repository";

export interface CompanyRepository {
  getCompany(getToken: GetTokenType): Promise<Company>;

  updateCompany(
    getToken: GetTokenType,
    credentials: Partial<Company>
  ): Promise<Company>;

  getCompanyLogo(getToken: GetTokenType): Promise<string>;

  deleteLogo(getToken: GetTokenType): Promise<boolean>;

  uploadLogo(getToken: GetTokenType, formData:FormData): Promise<Company>;
  
//   uploadLogo(getToken: GetTokenType, credential:{ file: string }): Promise<Company>;
}
