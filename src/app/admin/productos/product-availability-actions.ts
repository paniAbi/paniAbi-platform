"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

const productAvailabilitySchema = z.object({
  productId: z.string().cuid(),
  isActive: z.boolean(),
});

export type SetProductAvailabilityResult =
  { success: true } | { success: false; message: string };

const SAVE_FAILED = "No se pudo guardar el cambio. Probá de nuevo.";

// Sets the availability to the value Abril chose (not a toggle), so a click
// from a stale tab never flips the product the other way.
export async function setProductAvailability(
  values: z.infer<typeof productAvailabilitySchema>,
): Promise<SetProductAvailabilityResult> {
  if (!(await getCurrentUser())) {
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  }

  const parsedValues = productAvailabilitySchema.safeParse(values);

  if (!parsedValues.success) {
    return { success: false, message: SAVE_FAILED };
  }

  const { productId, isActive } = parsedValues.data;

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return { success: false, message: "No encontramos ese producto." };
    }

    await prisma.product.update({
      where: { id: productId },
      data: { isActive },
    });
  } catch (error) {
    console.error(error);
    return { success: false, message: SAVE_FAILED };
  }

  revalidatePath("/admin/productos");
  // The public view shows the "No disponible" mark too.
  revalidatePath("/");
  return { success: true };
}
