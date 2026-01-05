import { Company } from "@/core/domain/entities/company";
import { CompanyRepository } from "@/core/ports/company.repository";
import { GetTokenType } from "@/core/ports/customers.repository";

const STORAGE_KEY = "inmemory_company";

export class InMemoryCompanyRepository implements CompanyRepository {
  private company: Company;

  constructor(initialCompany?: Company) {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;

    if (stored) {
      try {
        this.company = JSON.parse(stored) as Company;
      } catch {
        this.company = initialCompany ?? this.defaultCompany();
      }
    } else {
      this.company = initialCompany ?? this.defaultCompany();
    }
  }

  private defaultCompany(): Company {
    return {
      id: "company-1",
      name: "Demo Company",
      email: "contact@demo.com",
      phone: "+33 6 00 00 00 00",
      addressLine1: "1 rue de la Paix",
      addressLine2: "",
      city: "Paris",
      state: "Île-de-France",
      postalCode: "75000",
      country: "France",
      taxId: "FR123456",
      tvaNumber: "FR987654321",
      siret: "123 456 789 00010",
      website: "https://demo.com",
      legalForm: "SARL",
      legalMentions: "Mentions légales",
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      logoS3Key: null,
      logoFilename: null,
      logoContentType: null,
      logoFileSize: null,
      logoUploadedAt: null,
    };
  }

  private persist() {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.company));
    }
  }

  async getCompany(getToken: GetTokenType): Promise<Company> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    return structuredClone(this.company);
  }

  async updateCompany(
    getToken: GetTokenType,
    credentials: Partial<Company>
  ): Promise<Company> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    this.company = {
      ...this.company,
      ...credentials,
      updatedAt: new Date().toISOString(),
    };

    this.persist();
    return structuredClone(this.company);
  }

  async getCompanyLogo(getToken: GetTokenType): Promise<string> {
        const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    if (!this.company.logoS3Key) {
      throw new Error("No logo uploaded");
    }

    return `/img/icons/user.png`;
  }

  async deleteLogo(getToken: GetTokenType): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    this.company = {
      ...this.company,
      logoS3Key: null,
      logoFilename: null,
      logoContentType: null,
      logoFileSize: null,
      logoUploadedAt: null,
      updatedAt: new Date().toISOString(),
    };

    this.persist();
    return true;
  }

  async uploadLogo(
    getToken: GetTokenType,
    formData: FormData
  ): Promise<Company> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const file = formData.get("file") as File | null;

    if (!file) throw new Error("No file provided");

    this.company = {
      ...this.company,
      logoS3Key: `logos/${crypto.randomUUID()}`,
      logoFilename: file.name,
      logoContentType: file.type,
      logoFileSize: file.size,
      logoUploadedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.persist();
    return structuredClone(this.company);
  }

  reset() {
    this.company = this.defaultCompany();
    this.persist();
  }
}
