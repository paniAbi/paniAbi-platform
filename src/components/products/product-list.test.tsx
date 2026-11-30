import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductList } from "@/components/products/product-list";

vi.mock("@/app/admin/productos/actions", () => ({ updateProduct: vi.fn() }));
vi.mock("@/app/admin/productos/product-availability-actions", () => ({
  setProductAvailability: vi.fn(),
}));

describe("ProductList", () => {
  it("renders the products it receives with prices in pesos", () => {
    render(
      <ProductList
        products={[
          {
            id: "cake-1",
            name: "Lemon loaf",
            priceCents: 125050,
            isActive: true,
          },
          {
            id: "cake-2",
            name: "Chocolate tart",
            priceCents: 80000,
            isActive: true,
          },
          {
            id: "cake-3",
            name: "Orange cake",
            priceCents: 150000,
            isActive: true,
          },
          {
            id: "cake-4",
            name: "Vanilla muffin",
            priceCents: 80005,
            isActive: true,
          },
        ]}
      />,
    );

    expect(screen.getByText("Lemon loaf")).toBeInTheDocument();
    expect(screen.getByText("Chocolate tart")).toBeInTheDocument();
    expect(screen.getByText("Orange cake")).toBeInTheDocument();
    expect(screen.getByText("Vanilla muffin")).toBeInTheDocument();
    expect(screen.getByText("$ 1.250,50")).toBeInTheDocument();
    expect(screen.getByText("$ 800")).toBeInTheDocument();
    expect(screen.getByText("$ 1.500")).toBeInTheDocument();
    expect(screen.getByText("$ 800,05")).toBeInTheDocument();
    expect(screen.queryByText("Available for sale")).not.toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Productos" })).toBeInTheDocument();
  });

  it("shows an empty state when there are no products", () => {
    render(<ProductList products={[]} />);

    expect(screen.getByText("Todavía no hay productos")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Agregá el primer producto con el formulario. Va a aparecer acá para todo el equipo.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("list", { name: "Productos" }),
    ).not.toBeInTheDocument();
  });

  it("lets Abril open a product and see its current name and price for editing", () => {
    render(
      <ProductList
        products={[
          {
            id: "p1",
            name: "Budín de limón",
            priceCents: 125050,
            isActive: true,
          },
        ]}
        categories={[]}
        currentCategoryId={null}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Editar Budín de limón" }),
    );
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue(
      "Budín de limón",
    );
    expect(screen.getByLabelText("Precio en pesos")).toHaveValue(1250.5);
  });

  it("keeps unavailable products in the list, marked in words", () => {
    render(
      <ProductList
        products={[
          {
            id: "p1",
            name: "Budín de limón",
            priceCents: 85000,
            isActive: true,
          },
          {
            id: "p2",
            name: "TEST - Chocotorta",
            priceCents: 3500000,
            isActive: false,
          },
        ]}
      />,
    );

    const [available, unavailable] = screen.getAllByRole("listitem");
    expect(available).not.toHaveTextContent("No disponible");
    expect(unavailable).toHaveTextContent("TEST - Chocotorta");
    expect(unavailable).toHaveTextContent("No disponible");
    expect(unavailable).toHaveTextContent("$ 35.000");
  });

  it("does not call a category empty when all its products are unavailable", () => {
    render(
      <ProductList
        products={[
          {
            id: "p2",
            name: "TEST - Chocotorta",
            priceCents: 3500000,
            isActive: false,
          },
        ]}
      />,
    );

    expect(
      screen.queryByText("Todavía no hay productos"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("TEST - Chocotorta")).toBeInTheDocument();
  });

  it("keeps the mark and the price next to a very long name", () => {
    const longName =
      "TEST - Torta de chocolate con dulce de leche, merengue italiano y frutos rojos de estación";
    render(
      <ProductList
        products={[
          { id: "p3", name: longName, priceCents: 900000, isActive: false },
        ]}
      />,
    );

    const item = screen.getByRole("listitem");
    expect(item).toHaveTextContent(longName);
    expect(item).toHaveTextContent("No disponible");
    expect(item).toHaveTextContent("$ 9.000");
  });

  it("never offers to delete a product", () => {
    render(
      <ProductList
        products={[
          {
            id: "p1",
            name: "Budín de limón",
            priceCents: 85000,
            isActive: false,
          },
        ]}
        categories={[]}
        currentCategoryId={null}
      />,
    );

    expect(
      screen.queryByRole("button", { name: /borrar|eliminar/i }),
    ).not.toBeInTheDocument();
  });

  it("lets Abril switch each product's availability from the list", () => {
    render(
      <ProductList
        products={[
          { id: "p1", name: "Budín", priceCents: 85000, isActive: true },
          {
            id: "p2",
            name: "Chocotorta",
            priceCents: 3500000,
            isActive: false,
          },
        ]}
        categories={[]}
        currentCategoryId={null}
      />,
    );

    const [available, unavailable] = screen.getAllByRole("listitem");
    expect(
      within(available).getByRole("button", {
        name: "Marcar como no disponible",
      }),
    ).toBeInTheDocument();
    expect(
      within(unavailable).getByRole("button", {
        name: "Marcar como disponible",
      }),
    ).toBeInTheDocument();
  });
});
