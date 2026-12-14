"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

const availabilitySchema = z.object({
  categoryId: z.string().cuid(),
  isActive: z.boolean(),
});

export async function setCategoryAvailability(
  values: z.infer<typeof availabilitySchema>,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser())) {
    return { success: false, message: "Tenés que entrar para guardar cambios." };
  }

  const parsed = availabilitySchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, message: "No se pudo guardar el cambio. Probá de nuevo." };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id: parsed.data.categoryId },
    });
    if (!category) {
      return { success: false, message: "No encontramos esa categoría." };
    }

    await prisma.category.update({
      where: { id: parsed.data.categoryId },
      data: { isActive: parsed.data.isActive },
    });
  } catch (error) {
    console.error(error);
    return { success: false, message: "No se pudo guardar el cambio. Probá de nuevo." };
  }

  revalidatePath("/admin/productos");
  revalidatePath("/");
  return { success: true };
}
