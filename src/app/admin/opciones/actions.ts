"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  optionListSchema,
  normalizeOptionListName,
  type OptionListValues,
} from "@/lib/option-list-schema";

export async function createOptionList(
  values: OptionListValues,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = optionListSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá el nombre.",
    };
  const normalizedName = normalizeOptionListName(parsed.data.name);
  try {
    if (await prisma.optionList.findUnique({ where: { normalizedName } })) {
      return { success: false, message: "Ya existe una lista con ese nombre." };
    }
    await prisma.optionList.create({
      data: { name: parsed.data.name, normalizedName },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { success: false, message: "Ya existe una lista con ese nombre." };
    }
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la lista. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/opciones");
  return { success: true };
}

export async function renameOptionList(
  id: string,
  values: OptionListValues,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  const parsed = optionListSchema.safeParse(values);
  if (!parsed.success)
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Revisá el nombre.",
    };
  if (!z.string().cuid().safeParse(id).success)
    return { success: false, message: "No encontramos esa lista." };
  const normalizedName = normalizeOptionListName(parsed.data.name);
  try {
    const existing = await prisma.optionList.findUnique({
      where: { normalizedName },
    });
    if (existing && existing.id !== id)
      return { success: false, message: "Ya existe una lista con ese nombre." };
    await prisma.optionList.update({
      where: { id },
      data: { name: parsed.data.name, normalizedName },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    )
      return { success: false, message: "Ya existe una lista con ese nombre." };
    console.error(error);
    return {
      success: false,
      message: "No se pudo guardar la lista. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/opciones");
  return { success: true };
}

export async function deleteOptionList(
  id: string,
): Promise<{ success: true } | { success: false; message: string }> {
  if (!(await getCurrentUser()))
    return {
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    };
  if (!z.string().cuid().safeParse(id).success)
    return { success: false, message: "No encontramos esa lista." };
  try {
    await prisma.optionList.delete({ where: { id } });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    )
      return { success: false, message: "No encontramos esa lista." };
    console.error(error);
    return {
      success: false,
      message: "No se pudo borrar la lista. Probá de nuevo.",
    };
  }
  revalidatePath("/admin/opciones");
  return { success: true };
}
