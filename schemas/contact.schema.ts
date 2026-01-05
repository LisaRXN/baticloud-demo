import { z } from "zod";

export const ContactSchema = z.object({
  id: z.string().optional(),
  firstName: z.string().min(1,"Le prénom est requis"),
  lastName: z.string().min(1,"Le nom est requis"),
  title: z
    .string()
    .optional(),
  email: z.email("L'email doit être valide").or(z.literal("")),
  phone: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
  mobile: z.string().min(10, "Entrez un numéro valide").or(z.literal("")).optional(),
  isPrimary: z.boolean().optional(),
  notes: z
    .string()
    .max(500, "Maximum 500 caractères"),
  createdAt: z.union([z.string(), z.date()]).optional(),
  updatedAt: z.union([z.string(), z.date()]).optional(),
});

export type ContactFormValues = z.infer<typeof ContactSchema>;
