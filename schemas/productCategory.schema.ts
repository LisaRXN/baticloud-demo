import { z } from "zod";


export const ProductCategorySchema = z.object({
  name: z.string().min(1, "Le nom est requis"), // Nom de la catégorie
  description: z.string().optional().default(""),
  parentId: z.string().optional().default(""),
  isActive: z.boolean().default(true).optional(), // Statut actif/inactif
  createdAt: z.string().optional(), // Date de création (ISO string)
  updatedAt: z.string().optional(), // Date de mise à jour (ISO string)
});

export type ProductCategoryFormValues = z.infer<typeof ProductCategorySchema>;

