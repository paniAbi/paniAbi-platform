import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  user: vi.fn(),
  product: vi.fn(),
  find: vi.fn(),
  findFirst: vi.fn(),
  count: vi.fn(),
  create: vi.fn(),
  updateMany: vi.fn(),
  revalidate: vi.fn(),
}));
vi.mock("@/lib/auth/session", () => ({ getCurrentUser: mocks.user }));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    product: { findUnique: mocks.product },
    productPresentation: {
      findUnique: mocks.find,
      findFirst: mocks.findFirst,
      count: mocks.count,
      create: mocks.create,
      updateMany: mocks.updateMany,
    },
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
import { createPresentation, updatePresentation } from "./presentation-actions";

describe("edit a product presentation", () => {
  const productId = "cm12345678901234567890123";
  const id = "cm12345678901234567890124";
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.find.mockResolvedValue(null);
    mocks.findFirst.mockResolvedValue({ isActive: true });
    mocks.count.mockResolvedValue(2);
    mocks.updateMany.mockResolvedValue({ count: 1 });
  });
  it("requires confirmation before deactivating the last available presentation", async () => {
    mocks.count.mockResolvedValue(1);
    const values = {
      name: "Chica",
      servings: "",
      units: "",
      isActive: "false" as const,
    };
    expect(await updatePresentation(productId, id, values)).toMatchObject({
      success: false,
      requiresConfirmation: true,
    });
    expect(mocks.updateMany).not.toHaveBeenCalled();
    expect(await updatePresentation(productId, id, values, true)).toEqual({
      success: true,
    });
    expect(mocks.updateMany).toHaveBeenCalledTimes(1);
  });
  it("saves name and quantities together only for the selected product", async () => {
    expect(
      await updatePresentation(productId, id, {
        name: "Grande",
        servings: "8.5",
        units: "2",
        isActive: "false",
      }),
    ).toEqual({ success: true });
    expect(mocks.updateMany).toHaveBeenCalledWith({
      where: { id, productId },
      data: {
        name: "Grande",
        normalizedName: "grande",
        servings: 8.5,
        units: 2,
        isActive: false,
      },
    });
  });
  it("allows its own normalized name but rejects another presentation's name", async () => {
    mocks.find
      .mockResolvedValueOnce({ id })
      .mockResolvedValueOnce({ id: "other" });
    expect(
      (
        await updatePresentation(productId, id, {
          name: "CHICA",
          servings: "",
          units: "",
          isActive: "true",
        })
      ).success,
    ).toBe(true);
    expect(
      (
        await updatePresentation(productId, id, {
          name: "Chica",
          servings: "",
          units: "",
          isActive: "true",
        })
      ).success,
    ).toBe(false);
    expect(mocks.updateMany).toHaveBeenCalledTimes(1);
  });
  it("requires sign in and rejects missing presentations", async () => {
    mocks.user.mockResolvedValueOnce(null);
    expect(
      (
        await updatePresentation(productId, id, {
          name: "Chica",
          servings: "",
          units: "",
          isActive: "true",
        })
      ).success,
    ).toBe(false);
    mocks.updateMany.mockResolvedValueOnce({ count: 0 });
    expect(
      (
        await updatePresentation(productId, id, {
          name: "Chica",
          servings: "",
          units: "",
          isActive: "true",
        })
      ).success,
    ).toBe(false);
  });
});

describe("create a product presentation", () => {
  const productId = "cm12345678901234567890123";
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.product.mockResolvedValue({ id: productId });
    mocks.find.mockResolvedValue(null);
    mocks.create.mockResolvedValue({});
  });
  it("requires a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect(
      (
        await createPresentation(productId, {
          name: "Chica",
          servings: "",
          units: "",
        })
      ).success,
    ).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it("stores optional values for the selected product", async () => {
    expect(
      await createPresentation(productId, {
        name: " Chica ",
        servings: "2.5",
        units: "",
      }),
    ).toEqual({ success: true });
    expect(mocks.create).toHaveBeenCalledWith({
      data: {
        productId,
        name: "Chica",
        normalizedName: "chica",
        servings: 2.5,
        units: null,
      },
    });
  });
  it("warns when the product already has a presentation with the same normalized name", async () => {
    mocks.find.mockResolvedValue({ id: "existing" });
    expect(
      await createPresentation(productId, {
        name: "Media-docena",
        servings: "",
        units: "",
      }),
    ).toEqual({
      success: false,
      message: "Este producto ya tiene una presentación con ese nombre.",
    });
    expect(mocks.find).toHaveBeenCalledWith({
      where: {
        productId_normalizedName: { productId, normalizedName: "media docena" },
      },
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it("rejects invalid data without saving", async () => {
    expect(
      (
        await createPresentation(productId, {
          name: "Chica",
          servings: "0",
          units: "1.5",
        })
      ).success,
    ).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
  });
});
