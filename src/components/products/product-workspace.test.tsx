import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProductWorkspace } from "@/components/products/product-workspace";

const mocks = vi.hoisted(() => ({
  createCategory: vi.fn(),
  createProduct: vi.fn(),
  updateProduct: vi.fn(),
  changeProductCategory: vi.fn(),
}));

vi.mock("@/app/admin/productos/category-actions", () => ({
  createCategory: mocks.createCategory,
}));

vi.mock("@/app/admin/productos/actions", () => ({
  createProduct: mocks.createProduct,
  updateProduct: mocks.updateProduct,
}));

vi.mock("@/app/admin/productos/product-category-actions", () => ({
  changeProductCategory: mocks.changeProductCategory,
}));

vi.mock("@/app/admin/productos/product-availability-actions", () => ({
  setProductAvailability: vi.fn(),
}));

afterEach(() => vi.clearAllMocks());

describe("ProductWorkspace", () => {
  it("keeps the destination notice after the product moves and opens its category", async () => {
    mocks.updateProduct.mockResolvedValue({ success: true });
    const cake = { id: "p1", name: "TEST - Budín", priceCents: 85000, isActive: true };
    const category = { id: "c123456789012345678901234", name: "Budines", products: [] };
    const view = render(<ProductWorkspace categories={[category]} uncategorizedProducts={[cake]} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar TEST - Budín" }));
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: category.id } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("Producto guardado. Ahora está en Budines.")).toBeInTheDocument();
    view.rerender(<ProductWorkspace categories={[{ ...category, products: [cake] }]} uncategorizedProducts={[]} />);
    expect(screen.getByText("Producto guardado. Ahora está en Budines.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Ir a Budines" }));
    expect(screen.getByRole("heading", { name: "Budines" })).toBeInTheDocument();
    expect(screen.getByText("TEST - Budín")).toBeInTheDocument();
  });

  it("shows the destination when moving a product to Sin categoría", async () => {
    mocks.updateProduct.mockResolvedValue({ success: true });
    const cake = { id: "p1", name: "TEST - Budín", priceCents: 85000, isActive: true };
    const category = { id: "c123456789012345678901234", name: "Budines", products: [cake] };
    render(<ProductWorkspace categories={[category]} uncategorizedProducts={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Budines" }));
    fireEvent.click(screen.getByRole("button", { name: "Editar TEST - Budín" }));
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("Producto guardado. Ahora está en Sin categoría.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Ir a Sin categoría" }));
    expect(screen.getByRole("heading", { name: "Sin categoría" })).toBeInTheDocument();
  });
  it("does not announce a destination when the save fails", async () => {
    mocks.updateProduct.mockResolvedValue({ success: false, message: "No se pudo guardar el producto. Probá de nuevo." });
    const cake = { id: "p1", name: "TEST - Budín", priceCents: 85000, isActive: true };
    const category = { id: "c123456789012345678901234", name: "Budines", products: [] };
    render(<ProductWorkspace categories={[category]} uncategorizedProducts={[cake]} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar TEST - Budín" }));
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: category.id } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("No se pudo guardar el producto. Probá de nuevo.")).toBeInTheDocument();
    expect(screen.queryByText(/Producto guardado. Ahora está en/)).not.toBeInTheDocument();
    expect(screen.getByLabelText("Categoría")).toHaveValue(category.id);
  });
  it("shows Sin categoría and opens its product form when no categories exist", () => {
    render(<ProductWorkspace categories={[]} uncategorizedProducts={[]} />);

    expect(
      screen.getByRole("button", { name: "Sin categoría" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Agregar producto" }));

    expect(
      screen.getByText("Agregar producto a Sin categoría"),
    ).toBeInTheDocument();
  });

  it("shows a selected category's products and saves a new product in it", async () => {
    mocks.createProduct.mockResolvedValue({ success: true });

    render(
      <ProductWorkspace
        categories={[
          {
            id: "c123456789012345678901234",
            name: "Budines",
            products: [
              {
                id: "budin-1",
                name: "Budín de limón",
                priceCents: 85000,
                isActive: true,
              },
            ],
          },
        ]}
        uncategorizedProducts={[]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Budines" }));

    expect(
      screen.getByRole("heading", { name: "Budines" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Budín de limón")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Agregar producto" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), {
      target: { value: "Budín de naranja" },
    });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), {
      target: { value: "900" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar producto" }));

    await waitFor(() => {
      expect(mocks.createProduct).toHaveBeenCalledWith({
        name: "Budín de naranja",
        pricePesos: 900,
        categoryId: "c123456789012345678901234",
      });
    });
  });

  it("keeps an empty category visible and lets Abril open its product form", () => {
    render(
      <ProductWorkspace
        categories={[{ id: "tortas", name: "Tortas", products: [] }]}
        uncategorizedProducts={[]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Tortas" }));

    expect(screen.getByRole("heading", { name: "Tortas" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Agregar producto" }));

    expect(screen.getByText("Agregar producto a Tortas")).toBeInTheDocument();
  });

  it("counts only available products in the category deactivation warning", async () => {
    render(
      <ProductWorkspace
        categories={[
          {
            id: "tortas",
            name: "Tortas",
            isActive: true,
            products: [
              { id: "one", name: "Torta uno", priceCents: 100, isActive: true },
              {
                id: "two",
                name: "Torta dos",
                priceCents: 100,
                isActive: false,
              },
            ],
          },
        ]}
        uncategorizedProducts={[]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Tortas" }));
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Estado de la categoría"), {
      target: { value: "false" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(/1 producto disponible/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/incluidos los no disponibles/),
    ).toBeInTheDocument();
  });

  it("warns when adding a product inside an inactive category", async () => {
    mocks.createProduct.mockClear();
    render(
      <ProductWorkspace
        categories={[
          {
            id: "cm12345678901234567890123",
            name: "Temporada",
            isActive: false,
            products: [],
          },
        ]}
        uncategorizedProducts={[]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Temporada (Desactivada)" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Agregar producto" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), {
      target: { value: "TEST - Torta" },
    });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), {
      target: { value: "800" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar producto" }));
    expect(
      await screen.findByText(/categoría está desactivada/i),
    ).toBeInTheDocument();
    expect(mocks.createProduct).not.toHaveBeenCalled();
  });
});
