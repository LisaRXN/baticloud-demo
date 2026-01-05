import { z } from "zod";

export const AddressSchema = z.object({
  id: z.string().nullable().optional(),
  addressType: z.string(),
  addressLine1: z.string().min(2, "Minimum 2 caractères"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "Minimum 2 caractères"),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().min(2, "Minimum 2 caractères"),
  isDefault: z.boolean().optional(),
  markForDeletion: z.boolean().default(false).optional(),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export type AddressFormValues = z.infer<typeof AddressSchema>;
