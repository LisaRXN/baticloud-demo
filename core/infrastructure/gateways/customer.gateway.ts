import {
  GetCustomersParams,
  GetTokenType,
  ResponseCustomers,
} from "@/core/ports/customers.repository";
import { Customer } from "@/core/domain/entities/customer";
import { CreateCustomer } from "@/core/use-cases/customers/create-customer/CreateCustomer.usecase";
import { DeleteCustomer } from "@/core/use-cases/customers/delete-customer/DeleteCustomer.usecase";
import { GetCustomerById } from "@/core/use-cases/customers/get-customer/GetCustomerById.usecase";
import { SearchCustomers } from "@/core/use-cases/customers/search-customers/SearchCustomers.usecase";
import { GetCustomers } from "@/core/use-cases/customers/get-customers/GetCustomers.usecase";
import { UpdateCustomer } from "@/core/use-cases/customers/update-customer/UpdateCustomer.usecase";
import { InMemoryCustomersRepository } from "../in-memory/in-memory-customer.repository";

const repository = new InMemoryCustomersRepository();

export async function createCustomerFn(
  getToken: GetTokenType,
  credentials: Partial<Customer>
) {
  const usecase = new CreateCustomer(repository);
  return await usecase.execute(getToken, credentials);
}

export async function deleteCustomerFn(getToken: GetTokenType, id: string) {
  const usecase = new DeleteCustomer(repository);
  return await usecase.execute(getToken, id);
}

export async function getCustomerByIdFn(getToken: GetTokenType, id: string) {
  const usecase = new GetCustomerById(repository);
  return await usecase.execute(getToken, id);
}

export async function getCustomersFn(
  params: GetCustomersParams
): Promise<ResponseCustomers> {
  if (params.search !== "" && params.search) {
    const usecase = new SearchCustomers(repository);
    return usecase.execute(params);
  }
  const usecase = new GetCustomers(repository);
  return usecase.execute(params);
}

export async function searchCustomersFn(params: GetCustomersParams) {
  const usecase = new SearchCustomers(repository);
  return await usecase.execute(params);
}

export async function updateCustomerFn(
  getToken: GetTokenType,
  data: Partial<Customer>
) {
  const usecase = new UpdateCustomer(repository);
  return await usecase.execute(getToken, data);
}
