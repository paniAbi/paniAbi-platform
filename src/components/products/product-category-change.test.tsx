import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductCategoryChange } from "@/components/products/product-category-change";
import { ProductEdit } from "@/components/products/product-edit";

const mocks = vi.hoisted(() => ({ changeProductCategory: vi.fn() }));

vi.mock("@/app/admin/productos/product-category-actions", () => ({
  changeProductCategory: mocks.changeProductCategory,
}));
vi.mock("@/app/admin/productos/actions", () => ({ updateProduct: vi.fn() }));

describe("ProductCategoryChange", () => {
  it("offers other categories and confirms before moving a product", async () => {
    mocks.changeProductCategory.mockResolvedValue({ success: true });

    render(
      <ProductCategoryChange
        productId="c123456789012345678901234"
        currentCategoryId="budines"
        categories={[
          { id: "budines", name: "Budines" },
          { id: "tortas", name: "Tortas" },
        ]}
      />,
    );

    expect(screen.queryByRole("option", { name: "Budines" })).toBeNull();
    expect(screen.getByRole("option", { name: "Tortas" })).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Sin categoría" }),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Cambiar categoría a…"), {
      target: { value: "tortas" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar cambio" }));

    await waitFor(() => {
      expect(mocks.changeProductCategory).toHaveBeenCalledWith({
        productId: "c123456789012345678901234",
        categoryId: "tortas",
      });
    });
  });

  it("warns before moving a product to an inactive category and lets Abril cancel or confirm", async () => {
    mocks.changeProductCategory
      .mockClear()
      .mockResolvedValue({ success: true });
    render(
      <ProductCategoryChange
        productId="p1"
        currentCategoryId="current"
        categories={[{ id: "seasonal", name: "Temporada", isActive: false }]}
      />,
    );
    expect(
      screen.getByRole("option", { name: "Temporada (Desactivada)" }),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Cambiar categoría a…"), {
      target: { value: "seasonal" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar cambio" }));
    expect(screen.getByText(/categoría está desactivada/i)).toBeInTheDocument();
    expect(mocks.changeProductCategory).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Seguir editando" }));
    expect(screen.getByLabelText("Cambiar categoría a…")).toHaveValue(
      "seasonal",
    );
    fireEvent.click(screen.getByRole("button", { name: "Confirmar cambio" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Confirmar y guardar" }),
    );
    await waitFor(() =>
      expect(mocks.changeProductCategory).toHaveBeenCalledWith({
        productId: "p1",
        categoryId: "seasonal",
      }),
    );
  });
  it("keeps the selected category and allows retrying after a connection failure", async () => {
    mocks.changeProductCategory
      .mockReset()
      .mockRejectedValueOnce(new Error("Connection lost"))
      .mockResolvedValueOnce({ success: true });
    render(
      <ProductCategoryChange
        productId="p1"
        currentCategoryId="current"
        categories={[{ id: "seasonal", name: "Temporada", isActive: false }]}
      />,
    );
    fireEvent.change(screen.getByLabelText("Cambiar categoría a…"), {
      target: { value: "seasonal" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar cambio" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Confirmar y guardar" }),
    );
    expect(
      await screen.findByText(
        "No se pudo guardar la categoría del producto. Probá de nuevo.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Cambiar categoría a…")).toHaveValue(
      "seasonal",
    );
    expect(
      screen.getByRole("button", { name: "Confirmar cambio" }),
    ).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Confirmar cambio" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Confirmar y guardar" }),
    );
    expect(
      await screen.findByText("Categoría actualizada."),
    ).toBeInTheDocument();
  });
  it("asks before discarding an edit when confirming a move to an inactive category", () => {
    mocks.changeProductCategory.mockReset();
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    render(
      <>
        <ProductCategoryChange
          productId="p1"
          currentCategoryId="current"
          categories={[{ id: "seasonal", name: "Temporada", isActive: false }]}
        />
        <ProductEdit
          product={{ id: "p1", name: "Torta", priceCents: 700000 }}
        />
      </>,
    );
    fireEvent.change(screen.getByLabelText("Cambiar categoría a…"), {
      target: { value: "seasonal" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar cambio" }));
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), {
      target: { value: "Torta nueva" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Confirmar y guardar" }),
    );
    expect(confirm).toHaveBeenCalledWith(
      "Tenés cambios sin guardar. ¿Querés descartarlos?",
    );
    expect(mocks.changeProductCategory).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue(
      "Torta nueva",
    );
    confirm.mockRestore();
  });
});
