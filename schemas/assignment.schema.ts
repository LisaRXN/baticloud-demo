import z from "zod";

export const AssignmentSchema = z.object({
  userIds: z.array(z.string()).optional(),
});

export type AssignmentFormValues = z.infer<typeof AssignmentSchema>;
