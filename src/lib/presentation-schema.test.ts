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
  });
  it.each([
    { name: "---", servings: "", units: "" },
    { name: "a".repeat(51), servings: "", units: "" },
    { name: "Chica", servings: "0", units: "" },
    { name: "Chica", servings: "", units: "1.5" },
    { name: "Chica", servings: "no", units: "" },
  ])("rejects invalid details", (values) => {
    expect(presentationSchema.safeParse(values).success).toBe(false);
  });
});
