import { DocumentRepository, GetDocumentParams } from "@/core/ports/document.repository";

export class GetDocument {
    
    constructor(private repository: DocumentRepository) {}

    async execute(params: GetDocumentParams) {
        const data = await this.repository.getDocument(params);
        return data;
    }


}