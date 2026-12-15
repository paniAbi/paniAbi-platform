import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ user: vi.fn(), findUnique: vi.fn(), create: vi.fn(), revalidate: vi.fn() }));
vi.mock("@/lib/auth/session", () => ({ getCurrentUser: mocks.user }));
vi.mock("@/lib/prisma", () => ({ prisma: { optionList: { findUnique: mocks.findUnique, create: mocks.create } } }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
import { createOptionList } from "./actions";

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
