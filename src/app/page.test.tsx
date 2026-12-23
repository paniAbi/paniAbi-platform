import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  findCategories: vi.fn(),
  findProducts: vi.fn(),
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    category: { findMany: mocks.findCategories },
    product: { findMany: mocks.findProducts },
  },
}));

import HomePage, { metadata } from "@/app/page";

const budin = {
  id: "p1",
  name: "Budín de limón",
  priceCents: 85000,
  isActive: true,
  presentations: [],
};
const chocotorta = {
  id: "p2",
  name: "Chocotorta",
  priceCents: 3500000,
  isActive: true,
  presentations: [],
};
const scone = {
  id: "p3",
  name: "Scone",
  priceCents: 380000,
  isActive: true,
  presentations: [],
};

// "Budín de limón$ 850": Intl separates the price with a no-break space.
function productsIn(listName: string) {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("listitem")
    .map((item) => item.textContent?.replace(/\s+/g, " "));
}

describe("HomePage (public view)", () => {
  it("shows products unavailable only when their own status or all presentations are unavailable", async () => {
    mocks.findProducts.mockResolvedValue([
      { ...budin, name: "Sin presentaciones", presentations: [] },
      {
        ...budin,
        id: "p2",
        name: "Una disponible",
        presentations: [{ isActive: false }, { isActive: true }],
      },
      {
        ...budin,
        id: "p3",
        name: "Ninguna disponible",
        presentations: [{ isActive: false }],
      },
      {
        ...budin,
        id: "p4",
        name: "Producto desactivado",
        isActive: false,
        presentations: [{ isActive: true }],
      },
    ]);
    render(await HomePage());
    expect(productsIn("Otros productos")).toEqual([
      "Sin presentaciones$ 850",
      "Una disponible$ 850",
      "Ninguna disponibleNo disponible$ 850",
      "Producto desactivadoNo disponible$ 850",
    ]);
  });
  beforeEach(() => {
    mocks.findCategories.mockReset().mockResolvedValue([]);
    mocks.findProducts.mockReset().mockResolvedValue([]);
  });

  it("shows the bakery name and each product with its price, by category", async () => {
    mocks.findCategories.mockResolvedValue([
      { id: "c1", name: "Tortas", products: [chocotorta] },
      { id: "c2", name: "budines", products: [budin] },
    ]);
    mocks.findProducts.mockResolvedValue([scone]);
    render(await HomePage());

    expect(
      screen.getByRole("heading", { level: 1, name: "paniAbi" }),
    ).toBeInTheDocument();
    // Alphabetical, with the products that have no category last.
    expect(
      screen
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(["budines", "Tortas", "Otros productos"]);
    expect(productsIn("budines")).toEqual(["Budín de limón$ 850"]);
    expect(productsIn("Tortas")).toEqual(["Chocotorta$ 35.000"]);
    expect(productsIn("Otros productos")).toEqual(["Scone$ 3.800"]);
  });

  it("does not show empty groups to customers", async () => {
    mocks.findCategories.mockResolvedValue([
      { id: "c1", name: "Tortas", products: [] },
      { id: "c2", name: "Budines", products: [budin] },
    ]);
    render(await HomePage());

    expect(
      screen
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(["Budines"]);
  });

  it("lets customers look but not change anything", async () => {
    mocks.findProducts.mockResolvedValue([budin]);
    render(await HomePage());

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(document.querySelector("form")).toBeNull();
  });

  it("says so when there are no products yet", async () => {
    mocks.findCategories.mockResolvedValue([
      { id: "c1", name: "Tortas", products: [] },
    ]);
    render(await HomePage());

    expect(
      screen.getByText("Todavía no hay productos para mostrar."),
    ).toBeInTheDocument();
  });

  it("asks only for what customers may see, available or not", async () => {
    await HomePage();

    const visible = {
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        priceCents: true,
        isActive: true,
        presentations: { select: { isActive: true } },
      },
    };
    expect(mocks.findProducts).toHaveBeenCalledWith({
      where: { categoryId: null },
      ...visible,
    });
    expect(mocks.findCategories.mock.calls[0][0].select.products).toEqual(
      visible,
    );
  });

  it("shows unavailable products with their price and the mark", async () => {
    mocks.findCategories.mockResolvedValue([
      {
        id: "c1",
        name: "Tortas",
        products: [{ ...chocotorta, isActive: false }],
      },
      { id: "c2", name: "Budines", products: [budin] },
    ]);
    mocks.findProducts.mockResolvedValue([{ ...scone, isActive: false }]);
    render(await HomePage());

    // A group whose products are all unavailable is still shown.
    expect(productsIn("Tortas")).toEqual(["ChocotortaNo disponible$ 35.000"]);
    expect(productsIn("Otros productos")).toEqual([
      "SconeNo disponible$ 3.800",
    ]);
    // Available products carry no mark.
    expect(productsIn("Budines")).toEqual(["Budín de limón$ 850"]);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("hides inactive categories and their products, then shows them again when reactivated", async () => {
    const categories = [
      {
        id: "c1",
        name: "Tortas",
        isActive: false,
        products: [chocotorta, { ...budin, isActive: false }],
      },
      { id: "c2", name: "Budines", isActive: true, products: [budin] },
    ];
    mocks.findCategories.mockImplementation(
      async ({ where }: { where?: { isActive?: boolean } }) =>
        categories.filter(
          (category) =>
            where?.isActive === undefined ||
            category.isActive === where.isActive,
        ),
    );
    mocks.findProducts.mockResolvedValue([scone]);
    const view = render(await HomePage());
    expect(
      screen.queryByRole("heading", { name: "Tortas" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Chocotorta")).not.toBeInTheDocument();
    expect(productsIn("Otros productos")).toEqual(["Scone$ 3.800"]);

    categories[0].isActive = true;
    view.unmount();
    render(await HomePage());
    expect(screen.getByRole("heading", { name: "Tortas" })).toBeInTheDocument();
    expect(productsIn("Tortas")).toEqual([
      "Chocotorta$ 35.000",
      "Budín de limónNo disponible$ 850",
    ]);
  });

  it("keeps the mark and the price next to a very long name", async () => {
    const longName =
      "TEST - Torta de chocolate con dulce de leche, merengue italiano y frutos rojos";
    mocks.findProducts.mockResolvedValue([
      {
        id: "p4",
        name: longName,
        priceCents: 900000,
        isActive: false,
        presentations: [],
      },
    ]);
    render(await HomePage());

    expect(productsIn("Otros productos")).toEqual([
      `${longName}No disponible$ 9.000`,
    ]);
  });

  it("keeps long names readable with their own price and availability", async () => {
    const longName = "Torta de chocolate con dulce de leche y frutillas";
    const unbrokenName = "Supercalifragilisticoextraordinariamente";
    mocks.findProducts.mockResolvedValue([
      { ...budin, name: longName, isActive: false },
      { ...chocotorta, name: unbrokenName },
    ]);
    render(await HomePage());

    const name = screen.getByText(longName);
    const row = name.closest("li")!;
    expect(within(row).getByText("No disponible")).toBeInTheDocument();
    expect(within(row).getByText(/850/)).toBeInTheDocument();
    expect(within(row).queryByText(/35\.000/)).not.toBeInTheDocument();
    for (const productName of [name, screen.getByText(unbrokenName)]) {
      expect(productName).not.toHaveClass("truncate");
      expect(productName).toHaveClass("break-words");
    }
  });
  it("names the tab after the bakery", () => {
    expect(metadata.title).toBe("paniAbi");
  });
});
