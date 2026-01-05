import { z } from "zod";

export const CustomerSchema = z.object({
  id: z.string().optional().nullable(),
  name: z.string().min(1, "Le nom est requis"),
  customerType: z.string().default("individual").optional(),
  customerNumber: z.string().or(z.literal("")).optional(),
  email: z.email("L'email doit être valide").or(z.literal("")).optional(),
  phone: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
  mobile: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
  fax: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
  website: z.url("Entrez URL valide http://...").or(z.literal("")).optional(),
  taxId: z.string().min(5, "Le numéro de TVA doit comporter au moins 5 caractères").or(z.literal("")).optional(),
  siret: z.string().max(14, "Le numéro de Siret doit comporter 14 caractères").or(z.literal("")).optional(),
  paymentTerms: z.number().min(0, "Entrez un nombre positif").default(0).optional(),
  creditLimit: z.number().min(0, "Entrez un nombre positif").default(0).optional(),
  industry: z.string().or(z.literal("")).or(z.literal("")).optional(),
  notes: z.string().max(500, "Maximum 500 caractères").or(z.literal("")).optional(),
  isActive: z.boolean().default(true).optional(),
  addresses: z.array(
    z.object({
      id: z.string().nullable().default(null).optional(),
      addressType: z.string().min(1),
      addressLine1: z.string().min(1, "L'adresse est requise"),
      addressLine2: z.string().or(z.literal("")).optional(),
      city: z.string().min(1, "La ville est requise"),
      state: z.string().or(z.literal("")).optional(),
      postalCode: z.string().or(z.literal("")).optional(),
      country: z.string().min(1, "Le pays est requis"),
      isDefault: z.boolean().default(false).optional(),
      createdAt: z.union([z.string(), z.date()]).nullable().default(null).optional(),
      updatedAt: z.union([z.string(), z.date()]).nullable().default(null).optional(),
    })
  ).default([]).optional(),
  contacts: z.array(
    z.object({
      id: z.string().nullable().default(null).optional(),
      firstName: z.string().min(1, "Le prénom est requis"),
      lastName: z.string().min(1, "Le nom est requis"),
      title: z.string().or(z.literal("")).optional(),
      email: z.email("L'email doit être valide").or(z.literal("")).optional(),
      phone: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
      mobile: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
      isPrimary: z.boolean().default(false).optional(),
      notes: z.string().max(500, "Maximum 500 caractères").or(z.literal("")).optional(),
      createdAt: z.union([z.string(), z.date()]).nullable().default(null).optional(),
      updatedAt: z.union([z.string(), z.date()]).nullable().default(null).optional(),
    })
  ).default([]).optional(),
  createdAt: z.union([z.string(), z.date()]).nullable().default(null).optional(),
  updatedAt: z.union([z.string(), z.date()]).nullable().default(null).optional(),
});

export type CustomerFormValues = z.infer<typeof CustomerSchema>;
