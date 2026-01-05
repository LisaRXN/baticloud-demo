import { Material } from "@/core/domain/entities/material";
import { MaterialRepository, UpdateMaterialParams } from "@/core/ports/material.repository";


export class UpdateMaterial{
  constructor(private repository: MaterialRepository) {}

  async execute(params: UpdateMaterialParams): Promise<Material> {

    const UpdateMaterial = await this.repository.updateMaterial(params);

    if (!UpdateMaterial) {
        throw new Error("Material not found");
    }
    return UpdateMaterial;
  }
}
