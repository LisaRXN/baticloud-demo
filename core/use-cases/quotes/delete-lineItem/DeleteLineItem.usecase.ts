import { QuoteRepository } from "@/core/ports/quote.repository";

export class DeleteLineItem {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<boolean> {
    
    const response = await this.repository.deleteLineItem(getToken, id);
    
    if (!response) {
      throw new Error("Error deleting product");
    
    }
    return response;
  }
}
