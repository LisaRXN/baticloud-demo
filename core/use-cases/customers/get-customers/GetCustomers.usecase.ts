import { CustomersRepository, GetCustomersParams, ResponseCustomers } from "@/core/ports/customers.repository";

export class GetCustomers {
  constructor(private repository: CustomersRepository) {}

  async execute(params: GetCustomersParams): Promise<ResponseCustomers> {
    const data = await this.repository.getCustomers(params);
    return data;
    
  }
}
