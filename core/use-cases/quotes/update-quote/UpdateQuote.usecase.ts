import { Quote, QuoteDetail } from "@/core/domain/entities/quote";
import { QuoteRepository } from "@/core/ports/quote.repository";

export class UpdateQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    credential: Partial<Quote>,
    id: string
  ): Promise<QuoteDetail> {
    const data = await this.repository.updateQuote(
      getToken,
      credential,
      id
    );
    return data;
  }
}
