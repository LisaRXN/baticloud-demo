import { Document } from "../domain/entities/document";
import { GetTokenType } from "./customers.repository";

export interface GetDocumentsParams {
  getToken: GetTokenType;
  entityType: string;
  entityId: string;
}

export interface GetDocumentParams {
  getToken: GetTokenType;
  entityType: string;
  entityId: string;
  documentId: string;
  fileName: string;
}

export interface DeleteDocumentParams {
  getToken: GetTokenType;
  documentId: string;
}

export interface CreateDocumentParams {
  getToken: GetTokenType;
  entityType: string;
  entityId: string;
  formData: FormData;
}

export interface DocumentRepository {
  getDocuments(params: GetDocumentsParams): Promise<Document[]>;

  getDocument(params: GetDocumentParams): Promise<void>;

  createDocument(params: CreateDocumentParams): Promise<Document>;

  deleteDocument(params: DeleteDocumentParams): Promise<boolean>;
}
