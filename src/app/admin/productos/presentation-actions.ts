"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { normalizeCategoryName } from "@/lib/category-schema";
import {
  presentationSchema,
  presentationEditSchema,
  type PresentationInput,
  type PresentationEditInput,
} from "@/lib/presentation-schema";
import { prisma } from "@/lib/prisma";

export async function createPresentation(
  productId: string,
  values: PresentationInput,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = presentationSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá los datos.",
    };
  if (!z.string().cuid().safeParse(productId).success)
    return { success: false, message: "No encontramos ese producto." };
  const normalizedName = normalizeCategoryName(parsed.data.name);
  try {
    if (
      !(await prisma.product.findUnique({
        where: { id: productId },
        select: { id: true },
      }))
    )
      return { success: false, message: "No encontramos ese producto." };
    if (
      await prisma.productPresentation.findUnique({
        where: { productId_normalizedName: { productId, normalizedName } },
      })
    )
      return {
        success: false,
        message: "Este producto ya tiene una presentación con ese nombre.",
      };
    await prisma.productPresentation.create({
      data: { productId, ...parsed.data, normalizedName },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    )
      return {
        success: false,
        message: "Este producto ya tiene una presentación con ese nombre.",
      };
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la presentación. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/productos");
  revalidatePath("/");
  return { success: true };
}

export async function updatePresentation(
  productId: string,
  id: string,
  values: PresentationEditInput,
  confirmedLast = false,
): Promise<
  | { success: true }
  | { success: false; message: string; requiresConfirmation?: boolean }
> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = presentationEditSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá los datos.",
    };
  if (
    !z.string().cuid().safeParse(productId).success ||
    !z.string().cuid().safeParse(id).success
  )
    return { success: false, message: "No encontramos esa presentación." };
  const normalizedName = normalizeCategoryName(parsed.data.name);
  try {
    if (!parsed.data.isActive && !confirmedLast) {
      const current = await prisma.productPresentation.findFirst({
        where: { id, productId },
        select: { isActive: true },
      });
      if (!current)
        return { success: false, message: "No encontramos esa presentación." };
      if (
        current.isActive &&
        (await prisma.productPresentation.count({
          where: { productId, isActive: true },
        })) === 1
      ) {
        return {
          success: false,
          requiresConfirmation: true,
          message:
            "Al desactivar la última presentación disponible, el producto se verá como no disponible en la página pública. Su disponibilidad propia no cambiará.",
        };
      }
    }
    const existing = await prisma.productPresentation.findUnique({
      where: { productId_normalizedName: { productId, normalizedName } },
      select: { id: true },
    });
    if (existing && existing.id !== id)
      return {
        success: false,
        message: "Este producto ya tiene una presentación con ese nombre.",
      };
    const result = await prisma.productPresentation.updateMany({
      where: { id, productId },
      data: { ...parsed.data, normalizedName },
    });
    if (result.count === 0)
      return { success: false, message: "No encontramos esa presentación." };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    )
      return {
        success: false,
        message: "Este producto ya tiene una presentación con ese nombre.",
      };
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la presentación. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/productos");
  revalidatePath("/");
  return { success: true };
}
