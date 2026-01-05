import { QuoteRepository } from "@/core/ports/quote.repository";

export class DeleteQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<boolean> {
    
    const response = await this.repository.deleteQuote(getToken, id);
    
    if (!response) {
      throw new Error("Error deleting quote");
    
    }
    return response;
  }
}
