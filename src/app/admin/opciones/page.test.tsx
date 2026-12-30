import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ requireUser: vi.fn(), findMany: vi.fn() }));
vi.mock("@/lib/auth/session", () => ({ requireUser: mocks.requireUser }));
vi.mock("@/lib/prisma", () => ({
  prisma: { optionList: { findMany: mocks.findMany } },
}));
vi.mock("@/components/options/option-list-workspace", () => ({
  OptionListWorkspace: ({
    lists,
  }: {
    lists: { name: string; options: { name: string }[] }[];
  }) => (
    <div>
      {lists.map((list) => (
        <section key={list.name} aria-label={list.name}>
          {list.options.map((option) => (
            <span key={option.name}>{option.name}</span>
          ))}
        </section>
      ))}
    </div>
  ),
}));
import OptionListsPage, { metadata } from "./page";

describe("general lists administration", () => {
  it("gives the page a descriptive browser tab title", () => {
    expect(metadata.title).toBe("Listas de opciones | paniAbi");
  });
  it("requires login and orders both lists and their options alphabetically", async () => {
    mocks.findMany.mockResolvedValue([
      { id: "2", name: "Toppings", options: [{ id: "3", name: "Nueces" }] },
      {
        id: "1",
        name: "Rellenos",
        options: [
          { id: "2", name: "Vainilla" },
          { id: "1", name: "Chocolate" },
        ],
      },
    ]);
    render(await OptionListsPage());
    expect(mocks.requireUser).toHaveBeenCalled();
    const sections = screen.getAllByRole("region");
    expect(
      sections.map((section) => section.getAttribute("aria-label")),
    ).toEqual(["Rellenos", "Toppings"]);
    expect(sections[0]).toHaveTextContent("ChocolateVainilla");
  });
});
