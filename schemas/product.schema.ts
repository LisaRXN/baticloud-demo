import { z } from "zod";

export const ProductSchema = z.object({

  id: z.uuid().optional(),
  categoryId: z.string().optional(),
  sku: z.string().min(1, { message: "Le numéro SKU est requis" }),
  name: z.string().min(1, { message: "Le nom est requis" }),
  description: z.string().optional(),
  productType: z.string().optional(),
  unitOfMeasure: z.string().optional(),

  basePrice: z.number().min(0, "Entrez un nombre positif").default(0),
  costPrice: z.number().min(0, "Entrez un nombre positif").default(0),

  taxType: z.enum(["STANDARD", "REDUCED", "SUPER_REDUCED", "EXEMPT"]),
  taxRate: z.number().optional(),

  trackInventory: z.boolean().default(false).optional(),
  currentStock: z.number().int({ message: "Entrez un nombre valide" }).nonnegative({ message: "currentStock must be >= 0" }).default(0).optional(),
  minStockLevel: z.number().int({ message: "Entrez un nombre valide" }).nonnegative({ message: "minStockLevel must be >= 0" }).default(0).optional(),

  isActive: z.boolean().default(true).optional(),

  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type ProductFormValues = z.infer<typeof ProductSchema>;
