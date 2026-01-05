import { QuoteDetail } from "@/core/domain/entities/quote";
import { QuoteRepository } from "@/core/ports/quote.repository";

export class ApproveQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<QuoteDetail> {
    const data = await this.repository.approveQuote(getToken, id);

    return data;
  }
}
