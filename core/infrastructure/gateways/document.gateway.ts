// import { HttpDocumentRepository } from "../http/http-document.repository";
import { GetDocuments } from "@/core/use-cases/documents/get-documents/GetDocuments.usecase";
import {
  CreateDocumentParams,
  DeleteDocumentParams,
  GetDocumentParams,
  GetDocumentsParams,
} from "@/core/ports/document.repository";
import { GetDocument } from "@/core/use-cases/documents/get-document/GetDocument.usecase";
import { CreateDocument } from "@/core/use-cases/documents/create-document/CreateDocument.usecase";
import { DeleteDocument } from "@/core/use-cases/documents/delete-document/DeleteDocument.usecase";
import { InMemoryDocumentRepository } from "../in-memory/in-memory-document.repository";

// const repository = new HttpDocumentRepository();
const repository = new InMemoryDocumentRepository();

export async function getDocumentsFn(params: GetDocumentsParams) {
  const usecase = new GetDocuments(repository);
  return await usecase.execute(params);
}

export async function getDocumentFn(params: GetDocumentParams) {
  const usecase = new GetDocument(repository);
  return await usecase.execute(params);
}

export async function createDocumentFn(params: CreateDocumentParams) {
  const usecase = new CreateDocument(repository);
  return await usecase.execute(params);
}

export async function deleteDocumentFn(params: DeleteDocumentParams) {
  const usecase = new DeleteDocument(repository);
  return await usecase.execute(params);
}
