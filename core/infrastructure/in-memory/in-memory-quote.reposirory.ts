import { QuoteDetail, Quote } from "@/core/domain/entities/quote";
import { QuoteSummary } from "@/core/domain/entities/quoteSummary";
import { GetTokenType } from "@/core/ports/customers.repository";
import {
  QuoteRepository,
  ResponseQuotes,
  GetQuotesParams,
  SortField,
  SortDirection,
  BulddeleteParams,
  ExportQuotesParams,
  ConvertResponse,
} from "@/core/ports/quote.repository";
import { quotesMock } from "@/data/quotes.mock";
import { customersMock } from "../../../data/customers.mock";

export class InMemoryQuoteRepository implements QuoteRepository {
  private quotes: QuoteDetail[];

  constructor(initialQuotes: QuoteDetail[] = quotesMock) {
    this.quotes = [...initialQuotes];
  }
  /* ----------------------------------
   Helpers
  ---------------------------------- */

  private toSummary(q: QuoteDetail): QuoteSummary {
    return {
      id: q.id,
      customerId: q.customerId,
      customerName: q.customerName,
      quoteNumber: q.quoteNumber,
      title: q.title,
      status: q.status,
      quoteDate: q.quoteDate,
      validUntil: q.validUntil,
      totalAmount: q.totalAmount,
      convertedToJobId: q.convertedToJobId || "",
      createdAt: q.createdAt,
    };
  }

  private paginate(
    list: QuoteDetail[],
    cursor: string | null | undefined,
    limit: number
  ) {
    const startIndex = cursor ? parseInt(cursor, 10) : 0;
    const slice = list.slice(startIndex, startIndex + limit);
    const nextCursor =
      startIndex + limit < list.length ? (startIndex + limit).toString() : null;

    return {
      slice,
      nextCursor,
      hasNext: nextCursor !== null,
    };
  }

  /* ----------------------------------
   Queries
  ---------------------------------- */

  async getQuotes(params: GetQuotesParams): Promise<ResponseQuotes> {
    const {
      getToken,
      cursor,
      limit = 20,
      sortBy = SortField.CREATED_AT,
      sortDir = SortDirection.DESC,
      status,
      q,
    } = params;

    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    // filtrage
    let filtered = [...this.quotes];
    if (status) filtered = filtered.filter((qu) => qu.status === status);
    if (q)
      filtered = filtered.filter((qu) =>
        qu.title.toLowerCase().includes(q.toLowerCase())
      );

    // mapping SortField => QuoteDetail key
    const sortFieldMap: Record<SortField, keyof QuoteDetail> = {
      [SortField.QUOTE_NUMBER]: "quoteNumber",
      [SortField.NAME]: "customerName",
      [SortField.TITLE]: "title",
      [SortField.STATUS]: "status",
      [SortField.QUOTE_DATE]: "quoteDate",
      [SortField.CREATED_AT]: "createdAt",
    };

    const key = sortFieldMap[sortBy];

    // tri
    filtered.sort((a, b) => {
      const fieldA = a[key];
      const fieldB = b[key];

      // comparer selon le type
      if (typeof fieldA === "string" && typeof fieldB === "string") {
        return sortDir === SortDirection.ASC
          ? fieldA.localeCompare(fieldB)
          : fieldB.localeCompare(fieldA);
      }

      if (typeof fieldA === "number" && typeof fieldB === "number") {
        return sortDir === SortDirection.ASC
          ? fieldA - fieldB
          : fieldB - fieldA;
      }

      return 0; // fallback si type différent ou undefined
    });

    // pagination avec cursor
    const { slice, nextCursor, hasNext } = this.paginate(
      filtered,
      cursor,
      limit
    );

    return {
      data: slice.map(this.toSummary),
      nextCursor,
      hasNext,
      size: slice.length,
    };
  }

  async createQuote(
    getToken: GetTokenType,
    credential: Partial<Quote>
  ): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const now = new Date().toISOString();
    const customerName = customersMock.find(
      (c) => c.id === credential.customerId
    )?.name;
    const newQuote: QuoteDetail = {
      id: `quote-${this.quotes.length + 1}`,
      customerId: credential.customerId!,
      customerName: customerName || `Customer Name`,
      quoteNumber: 1000 + this.quotes.length,
      title: credential.title!,
      description: credential.description ?? "",
      status:
        (credential.status as "sent" | "draft" | "approved" | "rejected") ??
        "draft",
      quoteAddressStreet: "",
      quoteAddressCity: "",
      quoteAddressPostalCode: "",
      quoteAddressCountry: "",
      quoteDate: credential.quoteDate ?? now,
      validUntil: credential.validUntil ?? now,
      subtotalAmount: credential.subtotalAmount ?? 0,
      taxAmount: credential.taxAmount ?? 0,
      totalAmount: credential.totalAmount ?? 0,
      convertedToJobId: null,
      createdAt: now,
      updatedAt: now,
      lineItems: credential.lineItems ?? [],
      taxBreakdown: [],
      notes: credential.notes,
      internalNotes: credential.internalNotes,
    };
    this.quotes.unshift(newQuote);
    return newQuote;
  }

  async updateQuote(
    getToken: GetTokenType,
    credential: Partial<Quote>,
    id: string
  ): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const index = this.quotes.findIndex((q) => q.id === id);
    if (index === -1) throw new Error("Quote not found");
    const updated = {
      ...this.quotes[index],
      ...credential,
      updatedAt: new Date().toISOString(),
    };
    this.quotes[index] = updated;
    return updated;
  }

  async getQuoteById(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const quote = this.quotes.find((q) => q.id === id);
    if (!quote) throw new Error("Quote not found");
    return quote;
  }

  async getQuotePDF(): Promise<void> {
    console.log("Simulated PDF download");
  }

  async exportQuotes(_params: ExportQuotesParams): Promise<void> {
    console.log("Simulated export quotes CSV", _params);
  }

  async bulkdeleteQuote(
    getToken: GetTokenType,
    credential: BulddeleteParams
  ): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    this.quotes = this.quotes.filter(
      (q) => !credential.quoteIds.includes(q.id)
    );
    return true;
  }

  async deleteQuote(getToken: GetTokenType, id: string): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const initialLength = this.quotes.length;
    this.quotes = this.quotes.filter((q) => q.id !== id);
    return this.quotes.length < initialLength;
  }

  async deleteLineItem(getToken: GetTokenType, id: string): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    let found = false;
    this.quotes = this.quotes.map((q) => {
      const initialLength = q.lineItems.length;
      q.lineItems = q.lineItems.filter((li) => li.id !== id);
      if (q.lineItems.length < initialLength) found = true;
      return q;
    });
    return found;
  }

  async sendQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    return this.updateQuote(getToken, { status: "sent" }, id);
  }

  async rejectQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    return this.updateQuote(getToken, { status: "rejected" }, id);
  }

  async approveQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    return this.updateQuote(getToken, { status: "approved" }, id);
  }

  async duplicateQuote(
    getToken: GetTokenType,
    id: string
  ): Promise<QuoteDetail> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const original = await this.getQuoteById(getToken, id);
    const duplicate = {
      ...original,
      id: `quote-${this.quotes.length + 1}`,
      quoteNumber: original.quoteNumber + 100,
    };
    this.quotes.push(duplicate);
    return duplicate;
  }

  async convertQuote(
    getToken: GetTokenType,
    id: string
  ): Promise<ConvertResponse> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    console.log(id);
    return { jobId: `job-${Math.floor(Math.random() * 1000)}` };
  }

  async sendQuoteEmail(getToken: GetTokenType, id: string): Promise<void> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    console.log(`Simulated sending email for quote ${id}`);
  }
}
