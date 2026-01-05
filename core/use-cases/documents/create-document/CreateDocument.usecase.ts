import {
  CreateDocumentParams,
  DocumentRepository,
} from "../../../ports/document.repository";

export class CreateDocument {
  constructor(private repository: DocumentRepository) {}

  async execute(params: CreateDocumentParams) {
    const data = await this.repository.createDocument(params);
    return data;
  }
}
