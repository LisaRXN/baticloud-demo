import { z } from "zod";

/* --- schema para cada línea (opcional) --- */
const lineItemSchema = z
  .object({
    lineItemType: z.string().min(2, "Le type est requis"),
    title: z.string().min(2, "L'intitulé est requis"),
    productId: z.string().optional(),
    description: z.string().min(2, "La description est requise"), // required
    unitOfMeasure: z.string().min(2, "L'unité est requise'"), // required
    quantity: z.number().min(0.01, "Entrez un nombre positif"), // required
    unitPrice: z.number().min(1, "Entrez un nombre positif"), // required
    sortOrder: z.number().optional(),
    taxType: z.enum(["STANDARD", "REDUCED", "SUPER_REDUCED", "EXEMPT"]),
    taxRate: z.number().optional(),
    taxAmount: z.number().optional(),
  })

/* --- schema principal --- */
export const QuoteSchema = z
  .object({
    customerId: z.string(), // required
    customerAddressId: z.string().optional(),
    title: z.string().min(1, "L'intitulé est requis"), // required
    description: z.string().optional(),
    quoteDate: z
      .string()
      .optional(),
    validUntil: z
      .string()
      .optional(),
    status: z.enum(["sent", "draft", "approved", "rejected"]).optional(),
    notes: z.string().optional(),
    internalNotes: z.string().optional(),
    subtotalAmount: z.number().optional(),
    taxAmount: z.number().optional(),
    totalAmount: z.number().optional(),
    paymentTerms: z.enum(["DAYS_30", "DAYS_30_END_OF_MONTH", "ON_RECEIPT", "CASH"]),
    remainingBalance: z.number().optional(),
    depositPercentage: z.number().optional(),
    latePaymentPenaltyRate: z.number().optional(),
    earlyPaymentDiscountRate: z.number().optional(),
    lineItems: z.array(lineItemSchema).optional(),
  })

/* util type inferred */
export type QuoteFormValues = z.infer<typeof QuoteSchema>;
