import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ user: vi.fn(), findUnique: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn(), revalidate: vi.fn() }));
vi.mock("@/lib/auth/session", () => ({ getCurrentUser: mocks.user }));
vi.mock("@/lib/prisma", () => ({ prisma: { optionList: { findUnique: mocks.findUnique, create: mocks.create, update: mocks.update, delete: mocks.remove } } }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
import { createOptionList, renameOptionList, deleteOptionList } from "./actions";

describe("create a general list", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id: "user" });
    mocks.findUnique.mockResolvedValue(null);
    mocks.create.mockResolvedValue({ id: "list" });
  });
  it("requires a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect((await createOptionList({ name: "Rellenos" })).success).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it("rejects invalid and duplicate names", async () => {
    expect((await createOptionList({ name: "---" })).success).toBe(false);
    mocks.findUnique.mockResolvedValue({ id: "existing" });
    expect((await createOptionList({ name: "RELLENOS" })).success).toBe(false);
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it("creates a list with a normalized name", async () => {
    expect(await createOptionList({ name: "  Dulce   de leche " })).toEqual({ success: true });
    expect(mocks.create).toHaveBeenCalledWith({ data: { name: "Dulce de leche", normalizedName: "dulce de leche" } });
  });
});

describe("rename a general list", () => {
  const id = "cm12345678901234567890123";
  beforeEach(() => { vi.clearAllMocks(); mocks.user.mockResolvedValue({ id: "user" }); mocks.findUnique.mockResolvedValue(null); mocks.update.mockResolvedValue({}); });
  it("does not save without a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect((await renameOptionList(id, { name: "Rellenos" })).success).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it.each(["", "---", "a".repeat(51)])("rejects invalid names", async (name) => {
    expect((await renameOptionList(id, { name })).success).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("rejects another list with the same name", async () => {
    mocks.findUnique.mockResolvedValue({ id: "other" });
    expect((await renameOptionList(id, { name: "RELLENOS" })).success).toBe(false);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("allows correcting its own spelling while preserving its options", async () => {
    mocks.findUnique.mockResolvedValue({ id });
    expect(await renameOptionList(id, { name: "  Rellenos  " })).toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledWith({ where: { id }, data: { name: "Rellenos", normalizedName: "rellenos" } });
  });
});

describe("delete a general list", () => {
  const id = "cm12345678901234567890123";
  beforeEach(() => { vi.clearAllMocks(); mocks.user.mockResolvedValue({ id: "user" }); mocks.remove.mockResolvedValue({}); });
  it("requires a signed-in user", async () => {
    mocks.user.mockResolvedValue(null);
    expect((await deleteOptionList(id)).success).toBe(false);
    expect(mocks.remove).not.toHaveBeenCalled();
  });
  it("rejects an invalid id", async () => {
    expect((await deleteOptionList("bad")).success).toBe(false);
    expect(mocks.remove).not.toHaveBeenCalled();
  });
  it("deletes the selected list", async () => {
    expect(await deleteOptionList(id)).toEqual({ success: true });
    expect(mocks.remove).toHaveBeenCalledWith({ where: { id } });
    expect(mocks.revalidate).toHaveBeenCalledWith("/admin/opciones");
  });
});
