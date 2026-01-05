import { z } from "zod";

/* --- schema pour chaque ligne de facture --- */
export const InvoiceLineItemSchema = z.object({
  lineNumber: z.number().int().optional(),
  productId: z.string().optional(),
  title: z.string().min(2, "L'intitulé est requis"),
  description: z.string().min(2, "La description est requise"),
  quantity: z.number().min(1, "Entrez un nombre positif"),
  unitPrice: z.number().min(1, "Entrez un nombre positif"),
  totalPrice: z.number().optional(),
});


/* util type inferred */
export type InvoiceLineItemFormValues = z.infer<typeof InvoiceLineItemSchema>;
