// @vitest-environment node
import { Prisma } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  create: vi.fn(),
  findMany: vi.fn(),
  update: vi.fn(),
  findCategory: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: mocks.getCurrentUser,
}));
vi.mock("@/lib/prisma", () => ({
  prisma: { product: { create: mocks.create, findMany: mocks.findMany, update: mocks.update }, category: { findUnique: mocks.findCategory } },
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

import { createProduct, updateProduct } from "@/app/admin/productos/actions";

const product = {
  name: "TEST - Budín de prueba",
  pricePesos: 850,
  categoryId: "c123456789012345678901234",
};

describe("createProduct", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getCurrentUser.mockResolvedValue({ id: "u1", username: "abril" });
    mocks.findMany.mockResolvedValue([]);
  });

  // Calls the server action directly, as anyone could with a hand-made
  // request, without going through any screen.
  it("saves nothing when nobody is logged in", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);

    await expect(createProduct(product)).resolves.toEqual({
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("stores the product in the category where Abril opened the form", async () => {
    await expect(createProduct(product)).resolves.toEqual({ success: true });

    expect(mocks.create).toHaveBeenCalledWith({
      data: {
        name: "TEST - Budín de prueba",
        normalizedName: "test budin de prueba",
        priceCents: 85000,
        categoryId: "c123456789012345678901234",
      },
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/admin/productos");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/");
  });

  it("creates new products as available", async () => {
    await createProduct(product);

    // The action leaves availability to the database, whose default is
    // "available".
    expect(mocks.create.mock.calls[0][0].data).not.toHaveProperty("isActive");
    const isActive = Prisma.dmmf.datamodel.models
      .find((model) => model.name === "Product")
      ?.fields.find((field) => field.name === "isActive");
    expect(isActive?.default).toBe(true);
  });

  it("answers in Spanish when the data arrives wrong", async () => {
    await expect(createProduct({ name: "", pricePesos: 800 })).resolves.toEqual(
      {
        success: false,
        message: "Revisá los datos del producto y probá de nuevo.",
      },
    );
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it.each(["budin de limon", "BUDÍN-DE-LIMÓN", " Budín   de limón "])(
    "does not save an existing product name written as %s",
    async (name) => {
      mocks.findMany.mockResolvedValue([{ name: "Budín de limón" }]);
      const result = await createProduct({ ...product, name });
      expect(result.success).toBe(false);
      expect(mocks.create).not.toHaveBeenCalled();
    },
  );

  it.each([
    [{ name: "Budines" }, "Budines"],
    [null, "Sin categoría"],
  ])("identifies the existing product category", async (category, label) => {
    mocks.findMany.mockResolvedValue([{ name: "Budín de limón", category }]);
    await expect(createProduct({ ...product, name: "budin de limon" })).resolves.toEqual({
      success: false,
      field: "name",
      message: `Ya hay un producto con ese nombre en ${label}. Elegí otro nombre o buscá el que ya cargaste.`,
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });
});

describe("updateProduct", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getCurrentUser.mockResolvedValue({ id: "u1" });
    mocks.update.mockResolvedValue({ id: "product-1" });
    mocks.findMany.mockResolvedValue([]);
  });

  it("saves the name and price for the selected product without changing its other information", async () => {
    await expect(updateProduct("product-1", { name: "Budín de limón", pricePesos: 1250.5 })).resolves.toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledWith({
      where: { id: "product-1" },
      data: { name: "Budín de limón", normalizedName: "budin de limon", priceCents: 125050 },
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/admin/productos");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/");
  });

  it("saves category and availability together with name and price", async () => {
    await expect(updateProduct("product-1", { name: "Budín", pricePesos: 800, categoryId: null, isActive: false })).resolves.toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledOnce();
    expect(mocks.update).toHaveBeenCalledWith({ where: { id: "product-1" }, data: { name: "Budín", normalizedName: "budin", priceCents: 80000, categoryId: null, isActive: false } });
  });
  it("does not change any product data if the selected category no longer exists", async () => {
    mocks.findCategory.mockResolvedValue(null);
    const result = await updateProduct("product-1", { name: "Budín", pricePesos: 900, categoryId: "c123456789012345678901234", isActive: false });
    expect(result.success).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("does not save if the user is not signed in", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    expect((await updateProduct("product-1", { name: "Budín", pricePesos: 800 })).success).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it.each([[{ name: "Budines" }, "Budines"], [null, "Sin categoría"]])(
    "warns where an existing product is found", async (category, label) => {
      mocks.findMany.mockResolvedValue([{ id: "other", name: "Budín de limón", category }]);
      await expect(updateProduct("product-1", { name: "budin-de-limon", pricePesos: 800 })).resolves.toEqual({
        success: false, field: "name",
        message: `Ya hay un producto con ese nombre en ${label}. Elegí otro nombre o buscá el que ya cargaste.`,
      });
      expect(mocks.update).not.toHaveBeenCalled();
    },
  );

  it("allows correcting the name of the same product", async () => {
    mocks.findMany.mockResolvedValue([{ id: "product-1", name: "budin", category: null }]);
    expect((await updateProduct("product-1", { name: "Budín", pricePesos: 800 })).success).toBe(true);
  });
});
