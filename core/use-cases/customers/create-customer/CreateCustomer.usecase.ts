import { Customer } from "@/core/domain/entities/customer";
import { CustomersRepository, GetTokenType } from "@/core/ports/customers.repository";

export class CreateCustomer {
  
  constructor(private repository: CustomersRepository) {}

  async execute(getToken:GetTokenType, credentials: Partial<Customer>): Promise<Customer> {

    const customer = await this.repository.createCustomer(getToken, credentials);
    if (!customer) {
      throw new Error("Impossible de créer le client");
    }
    return customer;
  }
}
