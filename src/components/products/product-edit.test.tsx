import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductEdit } from "@/components/products/product-edit";

const { updateProduct } = vi.hoisted(() => ({ updateProduct: vi.fn() }));
vi.mock("@/app/admin/productos/actions", () => ({ updateProduct }));

describe("ProductEdit warnings", () => {
  beforeEach(() => { updateProduct.mockReset(); });

  it("shows a duplicate warning by the name and keeps the edits", async () => {
    const message = "Ya hay un producto con ese nombre en Budines. Elegí otro nombre o buscá el que ya cargaste.";
    updateProduct.mockResolvedValue({ success: false, field: "name", message });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "budin" } });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "850" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText(message)).toHaveAttribute("id", "edit-name-p1-error");
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue("budin");
    expect(screen.getByLabelText("Precio en pesos")).toHaveValue(850);
  });

  it("warns for an empty name and negative price without saving", async () => {
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "---" } });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "-1" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("Escribí el nombre del producto.")).toBeInTheDocument();
    expect(screen.getByText("El precio tiene que ser de al menos un centavo.")).toBeInTheDocument();
    expect(updateProduct).not.toHaveBeenCalled();
  });
});
