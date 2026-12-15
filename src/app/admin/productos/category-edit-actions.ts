"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  categoryEditSchema,
  normalizeCategoryName,
  type CategoryEditValues,
} from "@/lib/category-schema";

export async function updateCategory(
  id: string,
  values: CategoryEditValues,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = categoryEditSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá los datos.",
    };
  const normalizedName = normalizeCategoryName(parsed.data.name);
  try {
    const existing = await prisma.category.findUnique({
      where: { normalizedName },
    });
    if (existing && existing.id !== id)
      return {
        success: false,
        message: "Ya existe una categoría con ese nombre.",
      };
    await prisma.category.update({
      where: { id },
      data: {
        name: parsed.data.name,
        normalizedName,
        isActive: parsed.data.isActive,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "Ya existe una categoría con ese nombre.",
      };
    }
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la categoría. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/productos");
  revalidatePath("/");
  return { success: true };
}
