import { describe, expect, it } from "vitest";
import { presentationSchema } from "./presentation-schema";

describe("presentation details", () => {
  it("accepts optional quantities and decimal servings", () => {
    expect(
      presentationSchema.parse({ name: " Chica ", servings: "2.5", units: "" }),
    ).toEqual({ name: "Chica", servings: 2.5, units: null });
    expect(
      presentationSchema.parse({ name: "12", servings: "", units: "3" }),
    ).toEqual({ name: "12", servings: null, units: 3 });
    expect(
      presentationSchema.parse({
        name: "Chica",
        servings: "2,5",
        units: "2147483647",
      }),
    ).toEqual({ name: "Chica", servings: 2.5, units: 2147483647 });
  });
  it("shows a clear limit for unit counts that cannot be stored", () => {
    const result = presentationSchema.safeParse({
      name: "Chica",
      servings: "",
      units: "9999999999",
    });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues[0].message).toBe(
        "La cantidad de unidades no puede superar 2.147.483.647.",
      );
  });
  it.each([
    { name: "---", servings: "", units: "" },
    { name: "a".repeat(51), servings: "", units: "" },
    { name: "Chica", servings: "0", units: "" },
    { name: "Chica", servings: "", units: "1.5" },
    { name: "Chica", servings: "no", units: "" },
    { name: "Chica", servings: "1-2", units: "" },
    { name: "Chica", servings: "", units: "10-12" },
  ])("rejects invalid details", (values) => {
    expect(presentationSchema.safeParse(values).success).toBe(false);
  });
});
