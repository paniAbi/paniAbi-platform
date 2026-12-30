"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  normalizeOptionListName,
  optionSchema,
  type OptionValues,
} from "@/lib/option-list-schema";

export async function createOption(
  listId: string,
  values: OptionValues,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = optionSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá el nombre.",
    };
  if (!z.string().cuid().safeParse(listId).success)
    return { success: false, message: "No encontramos esa lista." };
  const normalizedName = normalizeOptionListName(parsed.data.name);
  try {
    if (!(await prisma.optionList.findUnique({ where: { id: listId } })))
      return { success: false, message: "No encontramos esa lista." };
    if (
      await prisma.option.findUnique({
        where: { listId_normalizedName: { listId, normalizedName } },
      })
    ) {
      return {
        success: false,
        message: "Ya existe una opción con ese nombre en esta lista.",
      };
    }
    await prisma.option.create({
      data: { listId, name: parsed.data.name, normalizedName },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "Ya existe una opción con ese nombre en esta lista.",
      };
    }
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la opción. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/opciones");
  return { success: true };
}

export async function renameOption(
  listId: string,
  optionId: string,
  values: OptionValues,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = optionSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá el nombre.",
    };
  if (
    !z.string().cuid().safeParse(listId).success ||
    !z.string().cuid().safeParse(optionId).success
  )
    return { success: false, message: "No encontramos esa opción." };
  const normalizedName = normalizeOptionListName(parsed.data.name);
  try {
    const current = await prisma.option.findUnique({ where: { id: optionId } });
    if (!current || current.listId !== listId)
      return { success: false, message: "No encontramos esa opción." };
    const existing = await prisma.option.findUnique({
      where: { listId_normalizedName: { listId, normalizedName } },
    });
    if (existing && existing.id !== optionId)
      return {
        success: false,
        message: "Ya existe una opción con ese nombre en esta lista.",
      };
    await prisma.option.update({
      where: { id: optionId },
      data: { name: parsed.data.name, normalizedName },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    )
      return {
        success: false,
        message: "Ya existe una opción con ese nombre en esta lista.",
      };
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la opción. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/opciones");
  return { success: true };
}

export async function deleteOption(
  listId: string,
  optionId: string,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  if (
    !z.string().cuid().safeParse(listId).success ||
    !z.string().cuid().safeParse(optionId).success
  )
    return { success: false, message: "No encontramos esa opción." };
  try {
    const result = await prisma.option.deleteMany({
      where: { id: optionId, listId },
    });
    if (result.count === 0)
      return { success: false, message: "No encontramos esa opción." };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "No se pudo borrar la opción. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/opciones");
  return { success: true };
}
