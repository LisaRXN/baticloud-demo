import { Material } from "@/core/domain/entities/material";
import { CreateMaterialParams, MaterialRepository } from "@/core/ports/material.repository";


export class CreateMaterial{
  constructor(private repository: MaterialRepository) {}

  async execute(params: CreateMaterialParams): Promise<Material> {

    const newMaterial = await this.repository.createMaterial(params);

    if (!newMaterial) {
        throw new Error("Material not created");
    }
    return newMaterial;
  }

}
