import { Company } from "@/core/domain/entities/company";
import { CompanyRepository } from "@/core/ports/company.repository";
import { GetTokenType } from "@/core/ports/customers.repository";
import { fetcher } from "@/core/utils/fetcher";

export class HttpCompanyRepository implements CompanyRepository {

    private apiUrl: string = process.env.NEXT_PUBLIC_API_URL!;

    async getCompany(getToken: GetTokenType): Promise<Company> {
        return await fetcher<Company>(this.apiUrl, getToken, {
            method: "GET",
            url: `/api/companies`,
          });
    }

    async updateCompany(getToken: GetTokenType, credentials: Partial<Company>): Promise<Company> {
        return await fetcher<Company>(this.apiUrl, getToken, {
            method: "PUT",
            url: `/api/companies`,
            body: credentials
          });
    }

    async getCompanyLogo(getToken: GetTokenType): Promise<string> {
        return await fetcher<string>(this.apiUrl, getToken, {
            method: "GET",
            url: `/api/companies/logo/download-url`,
            response: "string"
          });
    }

    async deleteLogo(getToken: GetTokenType): Promise<boolean> {
        return await fetcher<boolean>(this.apiUrl, getToken, {
            method: "DELETE",
            url: `/api/companies/logo`,
            response: "boolean"
          });
    }

    async uploadLogo(getToken: GetTokenType, formData: FormData) {
        const token = await getToken();
    
        if (!token) {
          throw new Error("No access token available");
        }
    
        const res = await fetch(`${this.apiUrl}/api/companies/logo`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token ?? ""}`,
          },
          body: formData
        });
    
        const data = await res.json();

        if (!res.ok) {
          throw new Error(`Erreur ${res.status}`);
        }
    
        return data;
      }

}