import { Customer } from "@/core/domain/entities/customer";
import { CustomersRepository, GetTokenType } from "@/core/ports/customers.repository";

export class GetCustomerById{
  constructor(private repository: CustomersRepository) {}

  async execute(getToken:GetTokenType, id: string): Promise<Customer> {
    const client = await this.repository.getCustomerById(getToken, id);
    if (!client) {
        throw new Error("Client not found");
    }
    client.toPlain();
    return client;
  }
}
