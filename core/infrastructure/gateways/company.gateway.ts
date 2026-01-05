import { GetCompany } from "@/core/use-cases/company/get-company/GetCompany.usecase";
import { HttpCompanyRepository } from "../http/http-company.repository";
import { GetCompanyLogo } from "@/core/use-cases/company/get-company-logo/GetCompanyLogo.usecase";
import { UploadLogo } from "@/core/use-cases/company/upload-logo/UploadLogo.usecase";
import { Company } from "@/core/domain/entities/company";
import { UpdateCompany } from "@/core/use-cases/company/update-company/UpdateCompany.usecase";
import { DeleteLogo } from "@/core/use-cases/company/delete-logo/UploadLogo.usecase";
import { InMemoryCompanyRepository } from "../in-memory/in-memory-company.repository";

const Httprepository = new HttpCompanyRepository();
const repository = new InMemoryCompanyRepository();

export async function getCompanyFn(
  getToken: () => Promise<string | null>
) {
  const usecase = new GetCompany(repository);
  return await usecase.execute(getToken)
}

export async function updateCompanyFn(
  getToken: () => Promise<string | null>,
  credentials: Partial<Company>
) {
  const usecase = new UpdateCompany(repository);
  return await usecase.execute(getToken, credentials)
}

export async function getCompanyLogoFn(
  getToken: () => Promise<string | null>
) {
  const usecase = new GetCompanyLogo(repository);
  return await usecase.execute(getToken)
}

export async function deteleLogoFn(
  getToken: () => Promise<string | null>
) {
  const usecase = new DeleteLogo(repository);
  return await usecase.execute(getToken)
}

export async function uploadLogoFn(
  getToken: () => Promise<string | null>,
  formData: FormData
) {
  const usecase = new UploadLogo(repository);
  return await usecase.execute(getToken, formData)
}
