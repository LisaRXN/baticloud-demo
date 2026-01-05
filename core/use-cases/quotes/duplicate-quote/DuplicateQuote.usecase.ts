import { QuoteDetail } from "@/core/domain/entities/quote";
import { QuoteRepository } from "@/core/ports/quote.repository";

export class DuplicateQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<QuoteDetail> {
    const data = await this.repository.duplicateQuote(getToken, id);

    return data;
  }
}
