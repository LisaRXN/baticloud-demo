import { Quote, QuoteDetail } from "@/core/domain/entities/quote";
import { QuoteRepository } from "@/core/ports/quote.repository";

export class CreateQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    credential: Partial<Quote>
  ): Promise<QuoteDetail> {
    const data = await this.repository.createQuote(
      getToken,
      credential
    );
    return data;
  }
}
