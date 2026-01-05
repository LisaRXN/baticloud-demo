import { Document } from "@/core/domain/entities/document";
import {
  CreateDocumentParams,
  DeleteDocumentParams,
  DocumentRepository,
  GetDocumentParams,
  GetDocumentsParams,
} from "@/core/ports/document.repository";
import { fetcher } from "@/core/utils/fetcher";

export class HttpDocumentRepository implements DocumentRepository {
  private apiUrl: string = process.env.NEXT_PUBLIC_API_URL!;

  async getDocuments(params: GetDocumentsParams): Promise<Document[]> {
    const { getToken, entityType, entityId } = params;

    const query = new URLSearchParams({
      entityType,
      entityId,
    });

    return await fetcher<Document[]>(this.apiUrl, getToken, {
      method: "GET",
      url: `/api/documents?${query.toString()}`,
    });
  }

  async getDocument(params: GetDocumentParams): Promise<void> {
    const { getToken, documentId, entityType, entityId, fileName } = params;
    const token = await getToken();

    if (!token) {
      throw new Error("No access token available");
    }

    const query = new URLSearchParams({
      entityType,
      entityId,
    });

    const res = await fetch(`/api/documents/${documentId}/download-url?${query.toString()}`, {
      headers: {
        Authorization: `Bearer ${token ?? ""}`,
        "Content-Type": "application/json",
      },
    });

  
    // Lire la réponse en blob
    const blob = await res.blob();

    // Créer une URL temporaire
    const url = window.URL.createObjectURL(blob);

    // Créer un lien de téléchargement et cliquer dessus
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();

    // Nettoyer
    a.remove();
    window.URL.revokeObjectURL(url);
  }

  async createDocument(params: CreateDocumentParams) {
    const { getToken, entityType, entityId, formData } = params;

    const token = await getToken();

    if (!token) {
      throw new Error("No access token available");
    }

    const query = new URLSearchParams({
      entityType,
      entityId,
    });

    const res = await fetch(
      `${this.apiUrl}/api/documents/upload?${query.toString()}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token ?? ""}`,
        },
        body: formData,
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(`Erreur ${res.status}`);
    }

    return data;
  }

  async deleteDocument(params: DeleteDocumentParams): Promise<boolean> {
    const { getToken, documentId } = params;

    return await fetcher<boolean>(this.apiUrl, getToken, {
      method: "DELETE",
      url: `/api/documents/${documentId}`,
      response: "boolean",
    });
  }
}
