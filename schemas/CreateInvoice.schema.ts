import { z } from "zod";

export const CreateInvoiceSchema = z.object({
  issueDate: z.string().min(1, "La date d'émission est requise"),
  dueDate: z.string().min(1, "La date limite est requise"),
  status: z.string().min(1, "Le statut est requis"),
  subtotalAmount: z.number().nonnegative("Le montant doit être positif ou nul"),
  taxAmount: z.number().nonnegative("Le montant doit être positif ou nul"),
  totalAmount: z.number().nonnegative("Le montant doit être positif ou nul"),
});

export type CreateInvoiceFormValues = z.infer<typeof CreateInvoiceSchema>;
