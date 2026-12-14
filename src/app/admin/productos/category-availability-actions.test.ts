import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  findUnique: vi.fn(),
  update: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: { category: { findUnique: mocks.findUnique, update: mocks.update } },
}));
vi.mock("@/lib/auth/session", () => ({ getCurrentUser: mocks.getCurrentUser }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

import { setCategoryAvailability } from "./category-availability-actions";

describe("category availability", () => {
  const categoryId = "cm12345678901234567890123";

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getCurrentUser.mockResolvedValue({ id: "u1" });
    mocks.findUnique.mockResolvedValue({ id: categoryId });
    mocks.update.mockResolvedValue({});
  });

  it("does not change a category without a signed-in user", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);
    expect(await setCategoryAvailability({ categoryId, isActive: false })).toEqual({
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    });
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it.each([false, true])("sets availability to %s without changing products", async (isActive) => {
    expect(await setCategoryAvailability({ categoryId, isActive })).toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledWith({
      where: { id: categoryId },
      data: { isActive },
    });
  });

  it("reports a missing category without changing anything", async () => {
    mocks.findUnique.mockResolvedValue(null);
    expect(await setCategoryAvailability({ categoryId, isActive: false })).toEqual({
      success: false,
      message: "No encontramos esa categoría.",
    });
    expect(mocks.update).not.toHaveBeenCalled();
  });
});
