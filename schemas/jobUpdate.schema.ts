import { z } from "zod";

export const JobUpdateSchema = z.object({
  title: z.string().min(1, "Le titre de l'intervention est requis"),
  description: z.string().optional(),
  customerId: z.string().min(1, "Le nom du client est requis"),
  status: z.string().optional(),
  startDate: z.string().min(1, "La date de début est requise"),
  endDate: z.string().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  scheduleLater: z.boolean().default(false).optional(),
  jobAddressId: z.string().optional(),
  jobAddressStreet: z.string().optional(),
  jobAddressCity: z.string().optional(),
  jobAddressPostalCode: z.string().optional(),
  jobAddressCountry: z.string().optional(),
  notes: z.string().optional(),
  internalNotes: z.string().optional(),
  assignedUserIds:z.array(z.string()).optional(),
});

export type JobUpdateFormValues = z.infer<typeof JobUpdateSchema>;
