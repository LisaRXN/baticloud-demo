import { BulddeleteParams, QuoteRepository } from "@/core/ports/quote.repository";

export class BulkdeleteQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    credential: BulddeleteParams
  ): Promise<boolean> {

    const response = await this.repository.bulkdeleteQuote(getToken, credential);

    if (!response) {
      throw new Error("Error deleting quote");
    }
    return response;
  }
}
