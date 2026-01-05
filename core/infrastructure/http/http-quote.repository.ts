import { TokenContext } from "@/components/providers/token-provider";
import { Quote, QuoteDetail } from "@/core/domain/entities/quote";
import { GetTokenType } from "@/core/ports/customers.repository";
import {
  QuoteRepository,
  ResponseQuotes,
  GetQuotesParams,
  SortField,
  SortDirection,
  ConvertResponse,
  ExportQuotesParams,
  BulddeleteParams,
} from "@/core/ports/quote.repository";
import { fetcher } from "@/core/utils/fetcher";

export class HttpQuoteRepository implements QuoteRepository {
  static contextType = TokenContext;
  declare context: { getToken: () => Promise<string | null> } | null;
  private apiUrl: string = process.env.NEXT_PUBLIC_API_URL!;

  async getQuotes(params: GetQuotesParams): Promise<ResponseQuotes> {
    const {
      getToken,
      cursor,
      limit = 20,
      sortBy = SortField.CREATED_AT,
      sortDir = SortDirection.DESC,
      status,
      fromDate,
      toDate,
      q,
    } = params;

    const token = await getToken();

    if (!token) {
      throw new Error("No access token available");
    }

    const url = new URL(`${this.apiUrl}/api/quotes`);

    if (cursor) url.searchParams.set("cursor", cursor);
    url.searchParams.set("limit", limit.toString());
    url.searchParams.set("sortBy", sortBy);
    url.searchParams.set("sortDir", sortDir);
    if (status) url.searchParams.set("status", status);
    if (fromDate) url.searchParams.set("fromDate", fromDate);
    if (toDate) url.searchParams.set("toDate", toDate);
    if (q) url.searchParams.set("q", q);
    console.log("url quotes", url);

    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token ?? ""}`,
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || `Error ${res.status}`);
    }

    return data as ResponseQuotes;
  }

  async deleteQuote(getToken: GetTokenType, id: string): Promise<boolean> {
    return await fetcher<boolean>(this.apiUrl, getToken, {
      method: "DELETE",
      url: `/api/quotes/${id}`,
      response: "boolean",
    });
  }
  async deleteLineItem(getToken: GetTokenType, id: string): Promise<boolean> {
    return await fetcher<boolean>(this.apiUrl, getToken, {
      method: "DELETE",
      url: `/api/quotes/line-items/${id}`,
      response: "boolean",
    });
  }

  async bulkdeleteQuote(getToken: GetTokenType, credential: BulddeleteParams): Promise<boolean> {
    console.log("bulkdelete with", credential)
    return await fetcher<boolean>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/bulk-delete`,
      response: "boolean",
      body: credential
    });
  }

  async updateQuote(
    getToken: GetTokenType,
    credential: Partial<Quote>,
    id: string
  ): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "PUT",
      url: `/api/quotes/${id}`,
      body: credential,
    });
  }
  async createQuote(
    getToken: GetTokenType,
    credential: Partial<Quote>
  ): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes`,
      body: credential,
    });
  }

  async getQuoteById(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "GET",
      url: `/api/quotes/${id}`,
    });
  }

  async getQuotePDF(getToken: GetTokenType, id: string): Promise<void> {
    const token = await getToken();

    if (!token) {
      throw new Error("No access token available");
    }

    const res = await fetch(`${this.apiUrl}/api/quotes/${id}/pdf`, {
      headers: {
        Authorization: `Bearer ${token ?? ""}`,
        "Content-Type": "application/json",
      },
    });

    // Lire la réponse en blob
    const blob = await res.blob();

    // Créer une URL temporaire
    const url = window.URL.createObjectURL(blob);

    // Créer un lien de téléchargement et cliquer dessus
    const a = document.createElement("a");
    a.href = url;
    a.download = `quote_${id}.pdf`; // nom du fichier
    document.body.appendChild(a);
    a.click();

    // Nettoyer
    a.remove();
    window.URL.revokeObjectURL(url);
  }
  async exportQuotes(params: ExportQuotesParams): Promise<void> {
    const { getToken, status, fromDate, toDate, q } = params;

    const token = await getToken();

    if (!token) {
      throw new Error("No access token available");
    }

    const url = new URL(`${this.apiUrl}/api/quotes/export/csv`);

    if (status) url.searchParams.set("status", status);
    if (fromDate) url.searchParams.set("fromDate", fromDate);
    if (toDate) url.searchParams.set("toDate", toDate);
    if (q) url.searchParams.set("q", q);

    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token ?? ""}`,
        "Content-Type": "application/json",
      },
    });

    // Lire la réponse en blob
    const blob = await res.blob();

    // Créer une URL temporaire
    const fileUrl = window.URL.createObjectURL(blob);

    // Créer un lien de téléchargement et cliquer dessus
    const a = document.createElement("a");
    a.href = fileUrl;
    a.download = `quotes.csv`; // nom du fichier
    document.body.appendChild(a);
    a.click();

    // Nettoyer
    a.remove();
    window.URL.revokeObjectURL(fileUrl);
  }

  async sendQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/${id}/send`,
    });
  }

  async rejectQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/${id}/reject`,
    });
  }

  async approveQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/${id}/approve`,
    });
  }

  async duplicateQuote(
    getToken: GetTokenType,
    id: string
  ): Promise<QuoteDetail> {
    return await fetcher<QuoteDetail>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/${id}/duplicate`,
    });
  }

  async convertQuote(
    getToken: GetTokenType,
    id: string
  ): Promise<ConvertResponse> {
    return await fetcher<ConvertResponse>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/${id}/convert-to-job`,
    });
  }

  async sendQuoteEmail(getToken: GetTokenType, id: string): Promise<void> {
    return await fetcher<void>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/quotes/${id}/send-email`,
      response: "boolean",
    });
  }
}
