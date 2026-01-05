import { z } from "zod";

export const CompanyTaxSchema = z.object({
  siret: z
    .string()
    .transform((s) => (s ?? "").replace(/\D/g, "")) // keep only digits
    .refine((s) => /^\d{14}$/.test(s), {
      message: "Le SIRET doit contenir exactement 14 chiffres.",
    }),
  tvaNumber: z
    .string()
    .transform((s) => (s ?? "").toUpperCase().replace(/\s+/g, ""))
    .refine((s) => /^FR\d{11}$/.test(s), {
      message:
        "Le numéro de TVA doit être au format FR suivi de 11 chiffres (ex: FR12345678901).",
    }),
});
export const CompanyAddressSchema = z.object({
  addressLine1: z.string().min(1),
  addressLine2: z.string().optional(),
  city: z.string().min(1),
  postalCode: z.string().min(1),
  country: z.string().min(1),
});

export const CompanyContactSchema = z.object({
  name: z.string().min(1, "Le nom est requis").trim(),
  email: z.email("Email invalide").trim(),
  phone: z.string().min(1, "Le téléphone est requis").trim(),
  website: z
    .string()
    .url("URL invalide")
    .optional()
    .transform((v) => (v === "" ? null : v)),
});

/**
 * Company Zod schema
 */
export const CompanySchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Le nom est requis").trim(),
  email: z.email("Email invalide").trim(),
  phone: z.string().min(1, "Le téléphone est requis").trim(),
  addressLine1: z.string().min(1, "L'adresse est requise").trim(),
  addressLine2: z.string().optional(),
  city: z.string().min(1, "La ville est requise").trim(),
  state: z.string().min(1, "Le state est requis").trim(),
  postalCode: z.string().min(1, "Le code postal est requis").trim(),
  country: z.string().min(1, "Le pays est requis").trim(),
  taxId: z.string().min(1, "Le taxId est requis").trim(),
  website: z
    .string()
    .url("URL invalide")
    .nullable()
    .optional()
    .transform((v) => (v === "" ? null : v)),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  logoS3Key: z.string().nullable().optional(),
  logoFilename: z.string().nullable().optional(),
  logoContentType: z.string().nullable().optional(),
  logoFileSize: z.number().nullable().optional(),
  logoUploadedAt: z.string().nullable().optional().or(z.string().nullable()),
});

/**
 * Type inferred from schema
 */
export type CompanyTaxFormValues = z.infer<typeof CompanyTaxSchema>;
export type CompanyAddressFormValues = z.infer<typeof CompanyAddressSchema>;
export type CompanyContactFormValues = z.infer<typeof CompanyContactSchema>;
export type CompanyFormValues = z.infer<typeof CompanySchema>;
