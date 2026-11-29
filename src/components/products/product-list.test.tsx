import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductList } from "@/components/products/product-list";

vi.mock("@/app/admin/productos/actions", () => ({ updateProduct: vi.fn() }));

describe("ProductList", () => {
  it("renders the products it receives with prices in pesos", () => {
    render(
      <ProductList
        products={[
          { id: "cake-1", name: "Lemon loaf", priceCents: 125050 },
          { id: "cake-2", name: "Chocolate tart", priceCents: 80000 },
          { id: "cake-3", name: "Orange cake", priceCents: 150000 },
          { id: "cake-4", name: "Vanilla muffin", priceCents: 80005 },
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
    render(<ProductList products={[{ id: "p1", name: "Budín de limón", priceCents: 125050 }]} categories={[]} currentCategoryId={null} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Budín de limón" }));
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue("Budín de limón");
    expect(screen.getByLabelText("Precio en pesos")).toHaveValue(1250.5);
  });
});
