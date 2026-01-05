import { Material } from "@/core/domain/entities/material";
import { CreateMaterialParams, DeleteMaterialParams, GetMaterialParams, UpdateMaterialParams } from "@/core/ports/material.repository";
import { CreateMaterial } from "@/core/use-cases/materials/create-material/CreateMaterial.usecase";
import { DeleteMaterial } from "@/core/use-cases/materials/delete-material/DeleteMaterial.usecase";
import { GetMaterials } from "@/core/use-cases/materials/get-materials/GetMaterials.usecase";
// import { HttpMaterialRepository } from "../http/http-material.repository";
import { UpdateMaterial } from "@/core/use-cases/materials/update-material/UpdateMaterial.usecase";
import { InMemoryMaterialRepository } from "../in-memory/in-memory-material.repository";

// const repository = new HttpMaterialRepository();
const repository = new InMemoryMaterialRepository();

export async function getMaterialsFn(
  params: GetMaterialParams
): Promise<Material[]> {
  const usecase = new GetMaterials(repository);
  return await usecase.execute(params);
}

export async function createMaterialFn(
  params: CreateMaterialParams
): Promise<Material> {
  const usecase = new CreateMaterial(repository);
  return await usecase.execute(params);
}

export async function deleteMaterialFn(
  params: DeleteMaterialParams
): Promise<boolean> {
  const usecase = new DeleteMaterial(repository);
  return await usecase.execute(params);
}

export async function updateMaterialFn(
  params: UpdateMaterialParams
): Promise<Material> {
  const usecase = new UpdateMaterial(repository);
  return await usecase.execute(params);
}