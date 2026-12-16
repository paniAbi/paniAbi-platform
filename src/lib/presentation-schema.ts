import { z } from "zod";

const optionalQuantity = (whole: boolean) =>
  z
    .string()
    .trim()
    .refine(
      (value) => {
        if (!value) return true;
        const number = Number(value);
        return (
          Number.isFinite(number) &&
          number > 0 &&
          (!whole || Number.isSafeInteger(number))
        );
      },
      whole
        ? "Ingresá una cantidad de unidades entera y mayor que cero."
        : "Ingresá una cantidad de porciones mayor que cero.",
    )
    .transform((value) => (value ? Number(value) : null));

export const presentationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Escribí el nombre de la presentación.")
    .max(50, "El nombre no puede tener más de 50 caracteres. Achicalo.")
    .refine(
      (name) => /[\p{L}\p{N}]/u.test(name),
      "Escribí un nombre con letras o números.",
    )
    .transform((name) => name.replace(/\s+/g, " ")),
  servings: optionalQuantity(false),
  units: optionalQuantity(true),
});

export type PresentationInput = z.input<typeof presentationSchema>;
export type PresentationValues = z.output<typeof presentationSchema>;
export const presentationEditSchema = presentationSchema.extend({
  isActive: z.enum(["true", "false"]).transform((value) => value === "true"),
});
export type PresentationEditInput = z.input<typeof presentationEditSchema>;
export type PresentationEditValues = z.output<typeof presentationEditSchema>;
