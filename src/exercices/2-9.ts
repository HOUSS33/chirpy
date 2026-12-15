// 2.9 — Un schéma Zod pour un formulaire de contact.
import { z } from "zod";

export const ContactSchema = z.object({
  email: z.email("Email invalide"), // z.string().email() est dépréciée en Zod 4
  message: z.string().trim().min(10, "Au moins 10 caractères"),
  newsletter: z.boolean().default(false), // optionnel en entrée, booléen en sortie
});

// Le type des données validées, sans le réécrire à la main.
export type Contact = z.infer<typeof ContactSchema>;
// { email: string; message: string; newsletter: boolean }

// Ce qu'on peut passer au schéma.
export type ContactInput = z.input<typeof ContactSchema>;
// { email: string; message: string; newsletter?: boolean | undefined }
