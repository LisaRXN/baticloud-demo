import z from "zod";

export const LoginSchema = z.object({
    email: z.email("Veuillez entrer une adresse e-mail valide"),
    password: z.string().min(6, "Le mot de passe doit comporter au moins 6 caractères"),
    rememberMe: z.boolean().optional(),
})

export type LoginFormValues = z.infer<typeof LoginSchema>;
