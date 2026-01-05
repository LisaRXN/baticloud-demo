import { QuoteRepository } from "@/core/ports/quote.repository";

export class SendQuoteEmail {
  constructor(private repository: QuoteRepository) {}

  async execute(
    getToken: () => Promise<string | null>,
    id: string
  ): Promise<void> {
    const data = await this.repository.sendQuoteEmail(getToken, id);

    return data;
  }
}
