import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  user: vi.fn(),
  findList: vi.fn(),
  findOption: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
  revalidate: vi.fn(),
}));
vi.mock("@/lib/auth/session", () => ({ getCurrentUser: mocks.user }));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    optionList: { findUnique: mocks.findList },
    option: {
      findUnique: mocks.findOption,
      create: mocks.create,
      update: mocks.update,
      deleteMany: mocks.remove,
    },
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
import { createOption, renameOption, deleteOption } from "./option-actions";

describe("unexpected option errors", () => {
  const listId = "cm12345678901234567890123";
  const optionId = "cm12345678901234567890124";
  it.each([
    [
      "create",
      () => createOption(listId, { name: "Chocolate" }),
      mocks.findList,
      "No se pudo guardar la opción. Probá de nuevo.",
    ],
    [
      "rename",
      () => renameOption(listId, optionId, { name: "Chocolate" }),
      mocks.findOption,
      "No se pudo guardar la opción. Probá de nuevo.",
    ],
    [
      "delete",
      () => deleteOption(listId, optionId),
      mocks.remove,
      "No se pudo borrar la opción. Probá de nuevo.",
    ],
  ] as const)(
    "logs a failure during %s and shows a helpful message",
    async (_name, action, failing, message) => {
      const error = new Error("Unexpected database failure");
      const log = vi.spyOn(console, "error").mockImplementation(() => {});
      mocks.user.mockResolvedValue({ id: "user" });
      failing.mockReset().mockRejectedValueOnce(error);
      try {
        expect(await action()).toEqual({ success: false, message });
        expect(log).toHaveBeenCalledWith(error);
      } finally {
        log.mockRestore();
      }
    },
  );
});

describe("add options to a list", () => {
  const listId = "cm12345678901234567890123";
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.findList.mockResolvedValue({ id: listId });
    mocks.findOption.mockResolvedValue(null);
    mocks.create.mockResolvedValue({ id: "option" });
  });
  it("requires a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect((await createOption(listId, { name: "12" })).success).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it.each(["", "---", "a".repeat(51)])(
    "rejects invalid names",
    async (name) => {
      expect((await createOption(listId, { name })).success).toBe(false);
      expect(mocks.create).not.toHaveBeenCalled();
    },
  );
  it("rejects a duplicate in the selected list", async () => {
    mocks.findOption.mockResolvedValue({ id: "existing" });
    expect((await createOption(listId, { name: "LIMÓN" })).success).toBe(false);
    expect(mocks.findOption).toHaveBeenCalledWith({
      where: { listId_normalizedName: { listId, normalizedName: "limon" } },
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it("saves an option for only the selected list", async () => {
    expect(await createOption(listId, { name: " Dulce  de leche " })).toEqual({
      success: true,
    });
    expect(mocks.create).toHaveBeenCalledWith({
      data: {
        listId,
        name: "Dulce de leche",
        normalizedName: "dulce de leche",
      },
    });
  });
  it("reports a missing list", async () => {
    mocks.findList.mockResolvedValue(null);
    expect((await createOption(listId, { name: "12" })).success).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
  });
});

describe("rename an option", () => {
  const listId = "cm12345678901234567890123";
  const optionId = "cm12345678901234567890124";
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.findOption.mockImplementation(
      async ({ where }: { where: { id?: string } }) =>
        where.id ? { id: optionId, listId } : null,
    );
    mocks.update.mockResolvedValue({});
  });
  it("requires a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect(
      (await renameOption(listId, optionId, { name: "Chocolate" })).success,
    ).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it.each(["", "---", "a".repeat(51)])(
    "rejects invalid names",
    async (name) => {
      expect((await renameOption(listId, optionId, { name })).success).toBe(
        false,
      );
      expect(mocks.update).not.toHaveBeenCalled();
    },
  );
  it("rejects a name used by another option in the same list", async () => {
    mocks.findOption.mockImplementation(
      async ({ where }: { where: { id?: string } }) =>
        where.id ? { id: optionId, listId } : { id: "other" },
    );
    expect(
      (await renameOption(listId, optionId, { name: "Chocolate" })).success,
    ).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("allows correcting its own name without changing other options", async () => {
    mocks.findOption.mockImplementation(
      async ({ where }: { where: { id?: string } }) =>
        where.id ? { id: optionId, listId } : { id: optionId },
    );
    expect(
      await renameOption(listId, optionId, { name: "  Chocolate  " }),
    ).toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledWith({
      where: { id: optionId },
      data: { name: "Chocolate", normalizedName: "chocolate" },
    });
  });
});

describe("delete an option", () => {
  const listId = "cm12345678901234567890123";
  const optionId = "cm12345678901234567890124";
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.remove.mockResolvedValue({ count: 1 });
  });
  it("requires a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect((await deleteOption(listId, optionId)).success).toBe(false);
    expect(mocks.remove).not.toHaveBeenCalled();
  });
  it("deletes only the option within the selected list", async () => {
    expect(await deleteOption(listId, optionId)).toEqual({ success: true });
    expect(mocks.remove).toHaveBeenCalledWith({
      where: { id: optionId, listId },
    });
  });
  it("reports an option that is not in the list", async () => {
    mocks.remove.mockResolvedValue({ count: 0 });
    expect((await deleteOption(listId, optionId)).success).toBe(false);
  });
});
