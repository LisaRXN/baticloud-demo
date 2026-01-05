import { CustomersRepository, GetCustomersParams, ResponseCustomers } from "@/core/ports/customers.repository";

export class SearchCustomers {
  constructor(private repository: CustomersRepository) {}

  async execute(params: GetCustomersParams): Promise<ResponseCustomers> {
    const response = await this.repository.searchCustomers( params );
    return response;
  }
}
