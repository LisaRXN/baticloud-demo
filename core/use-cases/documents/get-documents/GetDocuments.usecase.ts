import { DocumentRepository, GetDocumentsParams } from "@/core/ports/document.repository";

export class GetDocuments {
    
    constructor(private repository: DocumentRepository) {}

    async execute(params: GetDocumentsParams) {
        const data = await this.repository.getDocuments(params);
        return data;
    }


}