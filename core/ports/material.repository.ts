import { Material } from "../domain/entities/material";
import { MaterialCreateRequest } from "../domain/entities/materialCreateRequest";
import { GetTokenType } from "./customers.repository";

export interface GetMaterialParams {
  getToken: GetTokenType;
  jobId: string;
  // companyId: string;
}
export interface DeleteMaterialParams {
  getToken: GetTokenType;
  jobId: string;
  materialId?: string;
  companyId?: string;
}
export interface CreateMaterialParams {
  getToken: GetTokenType;
  jobId: string;
  // companyId?: string;
  // userId?: string;
  material: MaterialCreateRequest;
}
export interface UpdateMaterialParams {
  getToken: GetTokenType;
  jobId: string;
  materialId: string,
  companyId?: string;
  userId?: string;
  material: MaterialCreateRequest;
}

export interface MaterialRepository {
  getMaterials(params: GetMaterialParams): Promise<Material[]>;

  createMaterial(params: CreateMaterialParams): Promise<Material>;

  deleteMaterial(params: DeleteMaterialParams): Promise<boolean>;

  updateMaterial(params: UpdateMaterialParams): Promise<Material>;
}
