import { DeleteMaterialParams, MaterialRepository } from "@/core/ports/material.repository";

export class DeleteMaterial{
  constructor(private repository: MaterialRepository) {}

  async execute(params: DeleteMaterialParams): Promise<boolean> {

    const response = await this.repository.deleteMaterial(params);

    if (!response) {
        throw new Error("Error deleting Material");
    }
    return response;
  }

}
