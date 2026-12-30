import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  user: vi.fn(),
  findUnique: vi.fn(),
  update: vi.fn(),
  revalidatePath: vi.fn(),
}));
vi.mock("@/lib/auth/session", () => ({ getCurrentUser: mocks.user }));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    category: {
      findUnique: mocks.findUnique,
      update: mocks.update,
    },
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));
import { updateCategory } from "./category-edit-actions";

describe("edit a category", () => {
  const id = "cm12345678901234567890123";
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.findUnique.mockResolvedValue(null);
    mocks.update.mockResolvedValue({});
  });
  it("does not save without a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect(
      (await updateCategory(id, { name: "Tortas", isActive: true })).success,
    ).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it.each(["", "   ", "---", "a".repeat(51)])(
    "rejects invalid name %s",
    async (name) => {
      expect((await updateCategory(id, { name, isActive: true })).success).toBe(
        false,
      );
      expect(mocks.update).not.toHaveBeenCalled();
    },
  );
  it("rejects a different category with the same normalized name", async () => {
    mocks.findUnique.mockResolvedValue({ id: "other" });
    expect(
      (await updateCategory(id, { name: "Pan-Dulce", isActive: false }))
        .success,
    ).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("warns when renaming to the name of a deactivated category", async () => {
    mocks.findUnique.mockResolvedValue({
      id: "inactive",
      name: "Budines",
      isActive: false,
    });
    await expect(
      updateCategory(id, { name: "budines", isActive: true }),
    ).resolves.toEqual({
      success: false,
      message: "Ya existe una categoría con ese nombre.",
    });
    expect(mocks.findUnique).toHaveBeenCalledWith({
      where: { normalizedName: "budines" },
    });
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("allows correcting the same category and saves name and state together", async () => {
    mocks.findUnique.mockResolvedValue({ id });
    expect(
      await updateCategory(id, { name: "  Pan Dulce  ", isActive: false }),
    ).toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledWith({
      where: { id },
      data: { name: "Pan Dulce", normalizedName: "pan dulce", isActive: false },
    });
  });
  it("accepts a category name of 50 characters", async () => {
    expect(
      await updateCategory(id, { name: "a".repeat(50), isActive: true }),
    ).toEqual({ success: true });
  });
  it("logs unexpected failures and returns a helpful message", async () => {
    const error = new Error("Unexpected database failure");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.findUnique.mockRejectedValueOnce(error);
    try {
      expect(
        await updateCategory(id, { name: "Tortas", isActive: true }),
      ).toEqual({
        success: false,
        message: "No se pudo guardar la categoría. Probá de nuevo.",
      });
      expect(log).toHaveBeenCalledWith(error);
    } finally {
      log.mockRestore();
    }
  });
});
