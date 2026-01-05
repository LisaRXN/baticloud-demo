import { Document } from "@/core/domain/entities/document";
import {
  CreateDocumentParams,
  DeleteDocumentParams,
  DocumentRepository,
  GetDocumentParams,
  GetDocumentsParams,
} from "@/core/ports/document.repository";

export class InMemoryDocumentRepository implements DocumentRepository {
  /**
   * Map clé → `${entityType}_${entityId}`, valeur → Document[]
   */
  private store = new Map<string, Document[]>();

  private getKey(entityType: string, entityId: string) {
    return `${entityType}_${entityId}`;
  }

  async getDocuments(params: GetDocumentsParams): Promise<Document[]> {
    const { entityType, entityId } = params;
    const key = this.getKey(entityType, entityId);
    const docs = this.store.get(key) ?? [];
    return docs.filter(doc => !doc.deleted);
  }

  async getDocument(params: GetDocumentParams): Promise<void> {
    const { getToken, entityType, entityId, documentId, fileName } = params;
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const key = this.getKey(entityType, entityId);
    const docs = this.store.get(key) ?? [];
    const doc = docs.find(d => d.id === documentId);

    if (!doc || doc.deleted) {
      throw new Error("Le document n'a pas été trouvé");
    }

    // Simulation du téléchargement en mémoire
    console.log(`Le document a été uploadé: ${fileName} (id=${documentId})`);
  }

  async createDocument(params: CreateDocumentParams): Promise<Document> {
    const { getToken, entityType, entityId, formData } = params;
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const key = this.getKey(entityType, entityId);
    const docs = this.store.get(key) ?? [];

    const now = new Date().toISOString();

    // Extraction simulée depuis formData
    const fileName = formData.get("fileName")?.toString() ?? `document_${docs.length + 1}.pdf`;
    const fileSize = parseInt(formData.get("fileSize")?.toString() ?? "0", 10);
    const contentType = formData.get("contentType")?.toString() ?? "application/pdf";
    const companyId = formData.get("companyId")?.toString() ?? "";

    const newDoc: Document = {
      id: crypto.randomUUID(),
      companyId,
      entityType,
      entityId,
      fileName,
      s3Key: `inmemory/${crypto.randomUUID()}`, // simulation clé S3
      fileSize,
      contentType,
      uploadedAt: now,
      uploadedBy: "",
      updatedAt: now,
      deleted: false,
    };

    this.store.set(key, [...docs, newDoc]);

    return newDoc;
  }

  async deleteDocument(params: DeleteDocumentParams): Promise<boolean> {
    const { getToken, documentId } = params;
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    for (const [key, docs] of this.store.entries()) {
      const index = docs.findIndex(d => d.id === documentId);
      if (index !== -1) {
        // On marque le document comme supprimé
        const updated = { ...docs[index], deleted: true, updatedAt: new Date().toISOString() };
        const next = [...docs];
        next[index] = updated;
        this.store.set(key, next);
        return true;
      }
    }

    return false;
  }
}
