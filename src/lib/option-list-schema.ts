import { z } from "zod";
import { normalizeCategoryName } from "@/lib/category-schema";

export const optionListSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Escribí el nombre de la lista.")
    .max(50, "El nombre no puede tener más de 50 caracteres. Achicalo.")
    .refine(
      (name) => /[\p{L}\p{N}]/u.test(name),
      "Escribí un nombre con letras o números.",
    )
    .transform((name) => name.replace(/\s+/g, " ")),
});

export type OptionListValues = z.infer<typeof optionListSchema>;
export const normalizeOptionListName = normalizeCategoryName;

export const optionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Escribí el nombre de la opción.")
    .max(50, "El nombre no puede tener más de 50 caracteres. Achicalo.")
    .refine(
      (name) => /[\p{L}\p{N}]/u.test(name),
      "Escribí un nombre con letras o números.",
    )
    .transform((name) => name.replace(/\s+/g, " ")),
});

export type OptionValues = z.infer<typeof optionSchema>;
