import { Material } from "@/core/domain/entities/material";
import {
  CreateMaterialParams,
  DeleteMaterialParams,
  GetMaterialParams,
  MaterialRepository,
  UpdateMaterialParams,
} from "@/core/ports/material.repository";

export class InMemoryMaterialRepository implements MaterialRepository {
  /**
   * key   → jobId
   * value → Material[]
   */
  private store = new Map<string, Material[]>();

  async getMaterials({ jobId }: GetMaterialParams): Promise<Material[]> {
    return this.store.get(jobId) ?? [];
  }

  async createMaterial({
    getToken,
    jobId,
    material,
  }: CreateMaterialParams): Promise<Material> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const materials = this.store.get(jobId) ?? [];

    const quantity = material.quantity;
    const unitCost = material.unitCost ?? 0;
    const unitPrice = material.unitPrice;

    const totalCost = quantity * unitCost;
    const totalPrice = quantity * unitPrice;
    const profitMargin = totalPrice - totalCost;
    const markupPercentage =
      totalCost === 0 ? 0 : (profitMargin / totalCost) * 100;

    const now = new Date().toISOString();

    const newMaterial: Material = {
      id: crypto.randomUUID(),
      jobId,

      productId: material.productId ?? "",
      productName: "",

      title: material.title,
      description: material.description,
      quantity,

      unitOfMeasure: material.unitOfMeasure ?? "",
      unitCost,
      unitPrice,

      totalCost,
      totalPrice,
      profitMargin,
      markupPercentage,

      usageDate: material.usageDate ?? now.substring(0, 10),
      usedByUserId: material.usedByUserId ?? "",
      usedByUserName: "",

      sortOrder: material.sortOrder ?? materials.length,
      notes: material.notes ?? "",

      createdAt: now,
      createdBy: "",
      createdByName: "",

      updatedAt: now,
      updatedBy: "",
      updatedByName: "",
    };

    this.store.set(jobId, [...materials, newMaterial]);

    return newMaterial;
  }

  async deleteMaterial({
    getToken,
    jobId,
    materialId,
  }: DeleteMaterialParams): Promise<boolean> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    if (!materialId) return false;

    const materials = this.store.get(jobId);
    if (!materials) return false;

    const next = materials.filter((m) => m.id !== materialId);
    const deleted = next.length !== materials.length;

    if (deleted) {
      this.store.set(jobId, next);
    }

    return deleted;
  }

  async updateMaterial({
    getToken,
    jobId,
    materialId,
    material,
  }: UpdateMaterialParams): Promise<Material> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const materials = this.store.get(jobId);
    if (!materials) {
      throw new Error("Material not found");
    }

    const index = materials.findIndex((m) => m.id === materialId);
    if (index === -1) {
      throw new Error("Material not found");
    }

    const existing = materials[index];

    const quantity = material.quantity;
    const unitCost = material.unitCost ?? existing.unitCost ?? 0;
    const unitPrice = material.unitPrice;

    const totalCost = quantity * unitCost;
    const totalPrice = quantity * unitPrice;
    const profitMargin = totalPrice - totalCost;
    const markupPercentage =
      totalCost === 0 ? 0 : (profitMargin / totalCost) * 100;

    const updated: Material = {
      ...existing,

      productId: material.productId ?? existing.productId,
      title: material.title,
      description: material.description,
      quantity,

      unitOfMeasure: material.unitOfMeasure ?? existing.unitOfMeasure,
      unitCost,
      unitPrice,

      totalCost,
      totalPrice,
      profitMargin,
      markupPercentage,

      usageDate: material.usageDate ?? existing.usageDate,
      usedByUserId: material.usedByUserId ?? existing.usedByUserId,

      sortOrder: material.sortOrder ?? existing.sortOrder,
      notes: material.notes ?? existing.notes,

      updatedAt: new Date().toISOString(),
    };

    const next = [...materials];
    next[index] = updated;
    this.store.set(jobId, next);

    return updated;
  }
}
