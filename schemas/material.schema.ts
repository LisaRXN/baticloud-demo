import { z } from "zod";

/* --- schema para cada línea (opcional) --- */
export const MaterialSchema = z
  .object({
    productId: z.string().optional(),
    title: z.string().min(2, "L'intitulé est requis"),
    description: z.string().min(2, "La description est requise"), // required
    quantity: z.number().min(0.01, "Entrez un nombre positif"), // required
    unitOfMeasure: z.string().optional(), 
    unitCost: z.number().optional(),
    unitPrice: z.number().min(1, "Entrez un nombre positif"), // required
    usageDate: z.string().min(1, "La date d'usage est requise"), // required
    usedByUserId: z.string().min(1, "L'artisant assigné est requis"), // required
    sortOrder: z.number().optional(),
    notes: z.string().optional(),

  })

export const MaterialsSchema = z.array(MaterialSchema);


/* util type inferred */
export type MaterialFormValues = z.infer<typeof MaterialSchema>;
export type MaterialsFormValues = z.infer<typeof MaterialsSchema>;
