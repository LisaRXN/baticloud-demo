import {
  DeleteDocumentParams,
  DocumentRepository,
} from "@/core/ports/document.repository";

export class DeleteDocument {
  constructor(private repository: DocumentRepository) {}

  async execute(params: DeleteDocumentParams) {
    const data = await this.repository.deleteDocument(params);
    return data;
  }
}
