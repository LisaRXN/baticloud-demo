import { z } from "zod";

/* --- schema pour chaque ligne de facture --- */
export const invoiceLineItemSchema = z.object({
  id: z.string("L'identifiant doit être un UUID valide"),
  lineNumber: z.number().int().optional(),
  productId: z
    .string("L'identifiant du produit doit être un UUID valide")
    .optional(),
  title: z.string().min(2, "L'intitulé est requis"),
  description: z.string().min(2, "La description est requise"),
  quantity: z.number().min(1, "Entrez un nombre positif"),
  unitPrice: z.number().min(0, "Entrez un prix valide"),
  unitOfMeasure: z.string().optional(),
  taxType: z.enum(["STANDARD", "REDUCED", "SUPER_REDUCED", "EXEMPT"]),
  taxRate: z.number().optional(),
  markForDeletion: z.boolean().default(false).optional(),
});

/* --- schema principal facture --- */
export const InvoiceSchema = z.object({
  issueDate: z.string().min(1, "La date d'émission est requise"),
  dueDate: z.string().min(1, "La date limite est requise"),
  status: z.string().optional(),
  invoiceAddressStreet: z.string().optional(),
  invoiceAddressCity: z.string().optional(),
  invoiceAddressPostalCode: z.string().optional(),
  invoiceAddressCountry: z.string().optional(),
  subtotalAmount: z.number().optional(),
  taxAmount: z.number().optional(),
  totalAmount: z.number().optional(),
  lineItems: z.array(invoiceLineItemSchema).optional(),
});

/* util type inferred */
export type InvoiceUpdateFormValues = z.infer<typeof InvoiceSchema>;
