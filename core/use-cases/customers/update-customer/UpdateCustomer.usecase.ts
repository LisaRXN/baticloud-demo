import { Customer } from "@/core/domain/entities/customer";
import { CustomersRepository, GetTokenType } from "@/core/ports/customers.repository";

export class UpdateCustomer {
  constructor(private repository: CustomersRepository) {}

  async execute(getToken: GetTokenType, credentials: Partial<Customer>): Promise<Customer> {
    credentials.addresses?.map((addr, idx, arr) => {
      if (arr.length === 1) {
        return { ...addr, isDefault: true };
      }
      else {
        return {...addr}
      }
    });


    const customer = await this.repository.updateCustomer(getToken, credentials);
    if (!customer) {
      throw new Error("Impossible de modifier les informations client");
    }
    return customer;
  }
}
