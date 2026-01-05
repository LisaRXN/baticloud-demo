import { TokenContext } from "@/components/providers/token-provider";
import { Material } from "@/core/domain/entities/material";
import {
  CreateMaterialParams,
  DeleteMaterialParams,
  GetMaterialParams,
  MaterialRepository,
  UpdateMaterialParams,
} from "@/core/ports/material.repository";
import { fetcher } from "@/core/utils/fetcher";

export class HttpMaterialRepository implements MaterialRepository {
  static contextType = TokenContext;
  declare context: { getToken: () => Promise<string | null> } | null;
  private apiUrl: string = process.env.NEXT_PUBLIC_API_URL!;

  getMaterials({
    getToken,
    jobId,
  }: GetMaterialParams): Promise<Material[]> {
    return fetcher<Material[]>(this.apiUrl, getToken, {
      method: "GET",
      url: `/api/jobs/${jobId}/materials`,
    });
  }

  createMaterial({
    getToken,
    jobId,

    material,
  }: CreateMaterialParams): Promise<Material> {
    return fetcher<Material>(this.apiUrl, getToken, {
      method: "POST",
      url: `/api/jobs/${jobId}/materials`,
      body: material,
    });
  }

  deleteMaterial({
    getToken,
    jobId,
    materialId,
  }: DeleteMaterialParams): Promise<boolean> {

    return fetcher<boolean>(this.apiUrl, getToken, {
      method: "DELETE",
      url: `/api/jobs/${jobId}/materials/${materialId}`,
      response:"boolean"
    });
  }

  updateMaterial({
    getToken,
    jobId,
    materialId,
    material,
  }: UpdateMaterialParams): Promise<Material> {

    return fetcher<Material>(this.apiUrl, getToken, {
      method: "PUT",
      url: `/api/jobs/${jobId}/materials/${materialId}`,
      body: material,
    });
  }
}
