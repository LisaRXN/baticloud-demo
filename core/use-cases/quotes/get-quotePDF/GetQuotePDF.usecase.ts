import { QuoteRepository } from "@/core/ports/quote.repository";

export class GetQuotePDF {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<void> {
    const data = await this.repository.getQuotePDF(getToken, id);

    return data;
  }
}
