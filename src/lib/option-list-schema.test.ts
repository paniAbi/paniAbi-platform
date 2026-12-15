import { describe, expect, it } from "vitest";
import {
  optionListSchema,
  normalizeOptionListName,
} from "./option-list-schema";

describe("option list names", () => {
  it.each(["", "   ", "---", "a".repeat(51)])(
    "rejects invalid names without saving: %s",
    (name) => {
      expect(optionListSchema.safeParse({ name }).success).toBe(false);
    },
  );
  it("accepts 50 characters, numeric names and meaningful symbols", () => {
    for (const name of ["a".repeat(50), "12", "Chocolate 70%"]) {
      expect(optionListSchema.safeParse({ name }).success).toBe(true);
    }
  });
  it("treats spelling variations as the same name and removes extra spaces", () => {
    expect(normalizeOptionListName("  Pan--Dulce  ")).toBe(
      normalizeOptionListName("pán dulce"),
    );
    expect(optionListSchema.parse({ name: "  Dulce   de leche  " }).name).toBe(
      "Dulce de leche",
    );
  });
});
