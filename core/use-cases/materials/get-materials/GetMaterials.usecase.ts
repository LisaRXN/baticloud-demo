import { Material } from "@/core/domain/entities/material";
import {
  GetMaterialParams,
  MaterialRepository,
} from "@/core/ports/material.repository";

export class GetMaterials {
  constructor(private repository: MaterialRepository) {}

  async execute(params: GetMaterialParams): Promise<Material[]> {
    const materials = await this.repository.getMaterials(params);
    if (!materials) {
      throw new Error("Materials not found");
    }
    return materials;
  }
}
