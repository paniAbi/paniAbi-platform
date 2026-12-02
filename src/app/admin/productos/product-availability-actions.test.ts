import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
  productFindUnique: vi.fn(),
  productUpdate: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    product: {
      findUnique: mocks.productFindUnique,
      update: mocks.productUpdate,
    },
  },
}));
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: mocks.getCurrentUser,
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

import { setProductAvailability } from "@/app/admin/productos/product-availability-actions";

const productId = "c123456789012345678901234";

describe("setProductAvailability", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getCurrentUser.mockResolvedValue({ id: "u1", username: "abril" });
    mocks.productFindUnique.mockResolvedValue({ id: productId });
    mocks.productUpdate.mockResolvedValue({});
  });

  it("changes nothing when nobody is logged in", async () => {
    mocks.getCurrentUser.mockResolvedValue(null);

    await expect(
      setProductAvailability({ productId, isActive: false }),
    ).resolves.toEqual({
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    });
    expect(mocks.productFindUnique).not.toHaveBeenCalled();
    expect(mocks.productUpdate).not.toHaveBeenCalled();
  });

  it.each([false, true])(
    "sets only the availability (%s), keeping name, price and category",
    async (isActive) => {
      await expect(
        setProductAvailability({ productId, isActive }),
      ).resolves.toEqual({ success: true });

      expect(mocks.productUpdate).toHaveBeenCalledWith({
        where: { id: productId },
        data: { isActive },
      });
      expect(mocks.revalidatePath).toHaveBeenCalledWith("/admin/productos");
      expect(mocks.revalidatePath).toHaveBeenCalledWith("/");
    },
  );

  it("leaves a product unavailable when it already was (another tab)", async () => {
    mocks.productFindUnique.mockResolvedValue({
      id: productId,
      isActive: false,
    });

    await expect(
      setProductAvailability({ productId, isActive: false }),
    ).resolves.toEqual({ success: true });
    expect(mocks.productUpdate).toHaveBeenCalledWith({
      where: { id: productId },
      data: { isActive: false },
    });
  });

  it("rejects data that does not name a product", async () => {
    await expect(
      setProductAvailability({ productId: "not-an-id", isActive: false }),
    ).resolves.toEqual({
      success: false,
      message: "No se pudo guardar el cambio. Probá de nuevo.",
    });
    expect(mocks.productUpdate).not.toHaveBeenCalled();
  });

  it("changes nothing when the product does not exist", async () => {
    mocks.productFindUnique.mockResolvedValue(null);

    await expect(
      setProductAvailability({ productId, isActive: false }),
    ).resolves.toEqual({
      success: false,
      message: "No encontramos ese producto.",
    });
    expect(mocks.productUpdate).not.toHaveBeenCalled();
  });

  it("warns and logs the error when saving fails", async () => {
    const error = new Error("database down");
    mocks.productUpdate.mockRejectedValue(error);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(
      setProductAvailability({ productId, isActive: false }),
    ).resolves.toEqual({
      success: false,
      message: "No se pudo guardar el cambio. Probá de nuevo.",
    });
    expect(log).toHaveBeenCalledWith(error);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    log.mockRestore();
  });
});
