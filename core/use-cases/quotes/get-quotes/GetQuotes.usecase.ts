import { QuoteRepository, ResponseQuotes, GetQuotesParams } from "@/core/ports/quote.repository";

export class GetQuotes {
  constructor(private repository: QuoteRepository) {}

  async execute(params: GetQuotesParams): Promise<ResponseQuotes> {

    const data = await this.repository.getQuotes(params);

    return data;
  }
}
