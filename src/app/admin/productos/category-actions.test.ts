import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  create: vi.fn(),
  findUnique: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    category: {
      create: mocks.create,
      findUnique: mocks.findUnique,
    },
  },
}));

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: mocks.getCurrentUser,
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

import { createCategory } from "@/app/admin/productos/category-actions";

describe("createCategory", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getCurrentUser.mockResolvedValue({ id: "u1", username: "abril" });
  });

  it("saves nothing when nobody is logged in", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);

    await expect(createCategory({ name: "Postres" })).resolves.toEqual({
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    });
    expect(mocks.findUnique).not.toHaveBeenCalled();
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("does not create a spelling variation of an existing category", async () => {
    mocks.findUnique.mockResolvedValue({ id: "category-1" });

    await expect(createCategory({ name: "Pan-Dulce" })).resolves.toEqual({
      success: false,
      message: "Ya existe una categoría con ese nombre.",
    });

    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("warns when a new category has the same name as a deactivated category", async () => {
    mocks.findUnique.mockResolvedValue({
      id: "inactive",
      name: "Budines",
      isActive: false,
    });
    await expect(createCategory({ name: "budines" })).resolves.toEqual({
      success: false,
      message: "Ya existe una categoría con ese nombre.",
    });
    expect(mocks.findUnique).toHaveBeenCalledWith({
      where: { normalizedName: "budines" },
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("saves a valid category in the agreed form", async () => {
    mocks.findUnique.mockResolvedValue(null);
    mocks.create.mockResolvedValue({ id: "category-1" });

    await expect(createCategory({ name: "  Postres  " })).resolves.toEqual({
      success: true,
    });

    expect(mocks.create).toHaveBeenCalledWith({
      data: { name: "Postres", normalizedName: "postres" },
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/admin/productos");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/");
  });
});
