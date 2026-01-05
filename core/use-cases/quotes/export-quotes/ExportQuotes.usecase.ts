import { QuoteRepository, GetQuotesParams } from "@/core/ports/quote.repository";

export class ExportQuotes {
  constructor(private repository: QuoteRepository) {}

  async execute(params: GetQuotesParams): Promise<void> {

    const data = await this.repository.exportQuotes(params);

    return data;
  }
}
