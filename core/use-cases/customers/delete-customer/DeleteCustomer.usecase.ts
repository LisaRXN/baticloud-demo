import { CustomersRepository, GetTokenType } from "@/core/ports/customers.repository";

export class DeleteCustomer{
    
  constructor(private repository: CustomersRepository) {}

  async execute(getToken:GetTokenType, id:string): Promise<boolean> {

    const success = await this.repository.deleteCustomer(getToken, id);
    if (!success) {
        throw new Error("Impossible de supprimer le client");
    }
    return success;
  }
}
