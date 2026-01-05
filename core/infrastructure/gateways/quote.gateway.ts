import { GetQuotes } from "@/core/use-cases/quotes/get-quotes/GetQuotes.usecase";
// import { HttpQuoteRepository } from "../http/http-quote.repository";
import { DeleteQuote } from "@/core/use-cases/quotes/delete-quote/DeleteQuote.usecase";
import { Quote, QuoteDetail } from "@/core/domain/entities/quote";
import { CreateQuote } from "@/core/use-cases/quotes/create-quote/CreateQuote.usecase";
import {
  ResponseQuotes,
  GetQuotesParams,
  ConvertResponse,
  BulddeleteParams,
} from "@/core/ports/quote.repository";
import { GetQuoteById } from "@/core/use-cases/quotes/get-quote/GetQuoteById.usecase";
import { GetQuotePDF } from "@/core/use-cases/quotes/get-quotePDF/GetQuotePDF.usecase";
import { SendQuote } from "@/core/use-cases/quotes/send-quote/SendQuote.usecase";
import { RejectQuote } from "@/core/use-cases/quotes/reject-quote/RejectQuote.usecase";
import { ApproveQuote } from "@/core/use-cases/quotes/approve-quote/ApproveQuote.usecase";
import { UpdateQuote } from "@/core/use-cases/quotes/update-quote/UpdateQuote.usecase";
import { ExportQuotes } from "@/core/use-cases/quotes/export-quotes/ExportQuotes.usecase";
import { DuplicateQuote } from "@/core/use-cases/quotes/duplicate-quote/DuplicateQuote.usecase";
import { ConvertQuote } from "@/core/use-cases/quotes/convert-quote/ConvertQuote.usecase";
import { SendQuoteEmail } from "@/core/use-cases/quotes/send-email/SendQuoteEmailusecase";
import { BulkdeleteQuote } from "@/core/use-cases/quotes/bulk-delete-quote/BulkDeleteQuote.usecase";
import { DeleteLineItem } from "@/core/use-cases/quotes/delete-lineItem/DeleteLineItem.usecase";
import { InMemoryQuoteRepository } from "../in-memory/in-memory-quote.reposirory";

// const repository = new HttpQuoteRepository();
const repository = new InMemoryQuoteRepository();

export async function getQuotesFn(
  params: GetQuotesParams
): Promise<ResponseQuotes> {
  const usecase = new GetQuotes(repository);
  return await usecase.execute(params);
}

export async function exportQuotesFn(params: GetQuotesParams): Promise<void> {
  const usecase = new ExportQuotes(repository);
  return await usecase.execute(params);
}

export async function deleteQuoteFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<boolean> {
  const usecase = new DeleteQuote(repository);
  return await usecase.execute(getToken, id);
}
export async function deleteLineItemFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<boolean> {
  const usecase = new DeleteLineItem(repository);
  return await usecase.execute(getToken, id);
}

export async function bulkdeleteQuoteFn(
  getToken: () => Promise<string | null>,
  credential: BulddeleteParams
): Promise<boolean> {
  const usecase = new BulkdeleteQuote(repository);
  return await usecase.execute(getToken, credential);
}

export async function createQuoteFn(
  getToken: () => Promise<string | null>,
  credentials: Partial<Quote>
): Promise<QuoteDetail> {
  const usecase = new CreateQuote(repository);
  return await usecase.execute(getToken, credentials);
}

export async function updateQuoteFn(
  getToken: () => Promise<string | null>,
  credentials: Partial<Quote>,
  id: string
): Promise<QuoteDetail> {
  const usecase = new UpdateQuote(repository);
  return await usecase.execute(getToken, credentials, id);
}

export async function getQuoteByIdFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<QuoteDetail> {
  const usecase = new GetQuoteById(repository);
  return await usecase.execute(getToken, id);
}

export async function getQuotePDFFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<void> {
  const usecase = new GetQuotePDF(repository);
  return await usecase.execute(getToken, id);
}
export async function sendQuoteFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<QuoteDetail> {
  const usecase = new SendQuote(repository);
  return await usecase.execute(getToken, id);
}

export async function rejectQuoteFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<QuoteDetail> {
  const usecase = new RejectQuote(repository);
  return await usecase.execute(getToken, id);
}
export async function approveQuoteFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<QuoteDetail> {
  const usecase = new ApproveQuote(repository);
  return await usecase.execute(getToken, id);
}
export async function duplicateQuoteFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<QuoteDetail> {
  const usecase = new DuplicateQuote(repository);
  return await usecase.execute(getToken, id);
}

export async function convertQuoteFn(
  getToken: () => Promise<string | null>,
  id: string
): Promise<ConvertResponse> {
  const usecase = new ConvertQuote(repository);
  return await usecase.execute(getToken, id);
}

export async function sendQuoteEmail(
  getToken: () => Promise<string | null>,
  id: string
): Promise<void> {
  const usecase = new SendQuoteEmail(repository);
  return await usecase.execute(getToken, id);
}
