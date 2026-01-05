import { Quote, QuoteDetail } from "../domain/entities/quote";
import { QuoteSummary } from "../domain/entities/quoteSummary";
import { GetTokenType } from "./customers.repository";

export interface ResponseQuotes {
  data: QuoteSummary[];
  nextCursor: string | null;
  hasNext: boolean;
  size: number;
}

export type ConvertResponse = {
  [key: string]: string;
}

export enum SortField {
  QUOTE_NUMBER = "QUOTE_NUMBER",
  NAME = "NAME",
  TITLE = "TITLE",
  STATUS = "STATUS",
  QUOTE_DATE = "QUOTE_DATE",
  CREATED_AT = "CREATED_AT"
}

export enum SortDirection {
  ASC = "ASC",
  DESC = "DESC"
}

export interface GetQuotesParams {
  getToken: GetTokenType;
  cursor?: string | null;
  limit?: number;
  sortBy?: SortField;
  sortDir?: SortDirection;
  status?: string;
  fromDate?: string;
  toDate?: string;
  q?: string
}

export interface BulddeleteParams {
  quoteIds: string[];
}

export interface ExportQuotesParams {
  getToken: GetTokenType;
  status?: string;
  q?: string
  fromDate?: string;
  toDate?: string;
}


export interface QuoteRepository {

    getQuotes(params: GetQuotesParams): Promise<ResponseQuotes>;

    createQuote(getToken: GetTokenType, credential: Partial<Quote>): Promise<QuoteDetail>;

    updateQuote(getToken: GetTokenType, credential: Partial<Quote>, id: string): Promise<QuoteDetail>;

    getQuoteById(getToken: GetTokenType, id: string): Promise<QuoteDetail>;

    getQuotePDF(getToken: GetTokenType, id: string): Promise<void>;

    exportQuotes(params: ExportQuotesParams): Promise<void>;

    bulkdeleteQuote(getToken: GetTokenType, credential: BulddeleteParams): Promise<boolean>;

    deleteQuote(getToken: GetTokenType, id: string): Promise<boolean>;

    deleteLineItem(getToken: GetTokenType, id: string): Promise<boolean>;

    sendQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail>;

    rejectQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail>;

    approveQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail>;

    duplicateQuote(getToken: GetTokenType, id: string): Promise<QuoteDetail>;

    convertQuote(getToken: GetTokenType, id: string): Promise<ConvertResponse>;

    sendQuoteEmail(getToken: GetTokenType, id: string): Promise<void>;




}