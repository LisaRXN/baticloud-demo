import { z } from "zod";

/* --- schema para cada línea (opcional) --- */
const lineItemSchema = z.object({
  id: z.string().optional(),
  lineItemType: z.string().min(2, "Le type est requis"),
  title: z.string().min(2, "L'intitulé est requis"),
  productId: z.string().optional(),
  description: z.string().min(2, "La description est requise"), // required
  unitOfMeasure: z.string().min(2, "L'unité de mesure est requise"), // required
  quantity: z.number().min(0.01, "Entrez un nombre positif"), // required
  unitPrice: z.number().min(1, "Entrez un nombre positif"), // required
  sortOrder: z.number().optional(),
  taxType: z.enum(["STANDARD", "REDUCED", "SUPER_REDUCED", "EXEMPT"]),
  taxRate: z.number().optional(),
  taxAmount: z.number().optional(),
});

export const lineItemsSchema = z.array(lineItemSchema);

/* --- schema principal --- */
export const QuoteUpdateSchema = z.object({
  title: z.string().min(1, "L'intitulé est requis"), // required
  description: z.string().optional(),
  quoteDate: z.string().optional(),
  validUntil: z.string().optional(),
  status: z.enum(["sent", "draft", "approved", "rejected"]).optional(),
  notes: z.string().optional(),
  internalNotes: z.string().optional(),
  lineItems: z.array(lineItemSchema).optional(),
});

/* util type inferred */
export type lineItemsFormValues = z.infer<typeof lineItemsSchema>;
export type QuoteUpdateFormValues = z.infer<typeof QuoteUpdateSchema>;
