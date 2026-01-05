import { Invoice } from "../domain/entities/invoice";
import { InvoiceDetail } from "../domain/entities/invoiceDetail";
import { GetTokenType } from "./customers.repository";

export enum SortField {
  QUOTE_NUMBER = "QUOTE_NUMBER",
  NAME = "NAME",
  TITLE = "TITLE",
  STATUS = "STATUS",
  QUOTE_DATE = "QUOTE_DATE",
  CREATED_AT = "CREATED_AT",
}

export enum SortDirection {
  ASC = "ASC",
  DESC = "DESC",
}

export interface ResponseQuotes {
  data: Invoice[];
  nextCursor: string | null;
  hasNext: boolean;
  size: number;
}

export interface InvoiceCreateRequest {
  issueDate?: string;
  dueDate: string;
  status?: string;
  subtotalAmount?: number;
  taxAmount?: number;
  totalAmount?: number;
}

export interface InvoiceUpdateRequest {
  issueDate: string;
  dueDate: string;
  status?: string;
  invoiceAddressStreet?: string;
  invoiceAddressCity?: string;
  invoiceAddressPostalCode?: string;
  invoiceAddressCountry?: string;
  subtotalAmount?: number;
  taxAmount?: number;
  totalAmount?: number;
}

export interface InvoicesParams {
  getToken: GetTokenType;
  token?: string;
  cursor?: string | null;
  limit?: number;
  sortBy?: SortField;
  sortDir?: SortDirection;
  status?: string;
  fromDate?: string;
  toDate?: string;
  q?: string;
}

export interface InvoiceRepository {
  // DELETE
  deleteInvoice(getToken: GetTokenType, id: string): Promise<boolean>;

  // GET
  getInvoices(params: InvoicesParams): Promise<ResponseQuotes>;

  getInvoiceById(getToken: GetTokenType, id: string): Promise<InvoiceDetail>;

  getInvoicePDF(getToken: GetTokenType, id: string): Promise<Blob>;

  exportInvoices(params: InvoicesParams): Promise<Blob>;

  // POST
  createInvoice(
    getToken: GetTokenType,
    credential: InvoiceCreateRequest,
    jobId:string,
  ): Promise<InvoiceDetail>;

  sendInvoiceEmail(getToken: GetTokenType, id: string): Promise<void>;

  // PUT
  updateInvoice(
    getToken: GetTokenType,
    credential: InvoiceUpdateRequest,
    id: string
  ): Promise<InvoiceDetail>;
}
