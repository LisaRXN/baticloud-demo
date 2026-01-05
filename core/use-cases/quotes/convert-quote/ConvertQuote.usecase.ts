import { ConvertResponse, QuoteRepository } from "@/core/ports/quote.repository";

export class ConvertQuote {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<ConvertResponse> {
    const data = await this.repository.convertQuote(getToken, id);

    return data;
  }
}
