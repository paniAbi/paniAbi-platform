import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductEdit } from "@/components/products/product-edit";

const { updateProduct } = vi.hoisted(() => ({ updateProduct: vi.fn() }));
vi.mock("@/app/admin/productos/actions", () => ({ updateProduct }));

describe("ProductEdit warnings", () => {
  beforeEach(() => { updateProduct.mockReset(); });

  it("opens all product details together and saves them in one action", async () => {
    updateProduct.mockResolvedValue({ success: true });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000, isActive: true }} categories={[{ id: "c123456789012345678901234", name: "Budines" }]} currentCategoryId={null} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    expect(screen.getByLabelText("Categoría")).toHaveValue("");
    expect(screen.getByLabelText("Disponibilidad")).toHaveValue("available");
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "c123456789012345678901234" } });
    fireEvent.change(screen.getByLabelText("Disponibilidad"), { target: { value: "unavailable" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("Producto actualizado.")).toBeInTheDocument();
    expect(updateProduct).toHaveBeenCalledOnce();
    expect(updateProduct).toHaveBeenCalledWith("p1", { name: "Torta nueva", pricePesos: 7000, categoryId: "c123456789012345678901234", isActive: false });
  });
  it("warns before saving a move to an inactive category", async () => {
    updateProduct.mockResolvedValue({ success: true });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000, isActive: true }} categories={[{ id: "c123456789012345678901234", name: "Temporada", isActive: false }]} currentCategoryId={null} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "c123456789012345678901234" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText(/Esta categoría está desactivada/)).toBeInTheDocument();
    expect(updateProduct).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Confirmar y guardar" }));
    expect(await screen.findByText("Producto actualizado.")).toBeInTheDocument();
  });
  it("shows the price confirmation in an accessible dialog without saving until confirmed", async () => {
    updateProduct.mockResolvedValue({ success: true });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "8500" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByRole("dialog", { name: "Confirmar cambios" })).toBeInTheDocument();
    expect(screen.getByText(/Precio anterior/)).toHaveTextContent("7.000");
    expect(screen.getByText(/Precio nuevo/)).toHaveTextContent("8.500");
    expect(updateProduct).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Seguir editando" }));
    expect(screen.getByLabelText("Precio en pesos")).toHaveValue(8500);
    expect(updateProduct).not.toHaveBeenCalled();
  });

  it("combines price and inactive category warnings in one confirmation", async () => {
    updateProduct.mockResolvedValue({ success: true });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000, isActive: true }} categories={[{ id: "c123456789012345678901234", name: "Temporada", isActive: false }]} currentCategoryId={null} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "8500" } });
    fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "c123456789012345678901234" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByRole("dialog", { name: "Confirmar cambios" })).toBeInTheDocument();
    expect(screen.getByText(/Precio anterior/)).toBeInTheDocument();
    expect(screen.getByText(/Precio nuevo/)).toBeInTheDocument();
    expect(screen.getByText(/Esta categoría está desactivada/)).toBeInTheDocument();
    expect(updateProduct).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Confirmar y guardar" }));
    expect(await screen.findByText("Producto actualizado.")).toBeInTheDocument();
    expect(updateProduct).toHaveBeenCalledOnce();
  });
  it("shows a duplicate warning by the name and keeps the edits", async () => {
    const message = "Ya hay un producto con ese nombre en Budines. Elegí otro nombre o buscá el que ya cargaste.";
    updateProduct.mockResolvedValue({ success: false, field: "name", message });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "budin" } });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "850" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    const confirmation = await screen.findByRole("button", { name: "Confirmar y guardar" });
    fireEvent.click(confirmation);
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

  it("asks to confirm the old and new price, and cancellation preserves both edits", async () => {
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "70000" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText(/\$\s*7\.000/)).toBeInTheDocument();
    expect(screen.getByText(/\$\s*70\.000/)).toBeInTheDocument();
    expect(updateProduct).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Seguir editando" }));
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue("Torta nueva");
    expect(screen.getByLabelText("Precio en pesos")).toHaveValue(70000);
    expect(updateProduct).not.toHaveBeenCalled();
  });

  it("saves both changes only after confirming the new price", async () => {
    updateProduct.mockResolvedValue({ success: true });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.change(screen.getByLabelText("Precio en pesos"), { target: { value: "70000" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    fireEvent.click(await screen.findByRole("button", { name: "Confirmar y guardar" }));
    expect(await screen.findByText("Producto actualizado.")).toBeInTheDocument();
    expect(updateProduct).toHaveBeenCalledWith("p1", { name: "Torta nueva", pricePesos: 70000 });
  });

  it("asks before discarding an unfinished edit", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.click(screen.getByRole("button", { name: "Cancelar edición" }));
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue("Torta nueva");
    fireEvent.click(screen.getByRole("button", { name: "Cancelar edición" }));
    expect(screen.queryByLabelText("Nombre del producto")).not.toBeInTheDocument();
    expect(confirm).toHaveBeenCalledTimes(2);
    confirm.mockRestore();
  });

  it("saves a name-only edit without a price confirmation", async () => {
    updateProduct.mockResolvedValue({ success: true });
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("Producto actualizado.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Confirmar y guardar" })).not.toBeInTheDocument();
    expect(updateProduct).toHaveBeenCalledWith("p1", { name: "Torta nueva", pricePesos: 7000 });
  });

  it("protects edits when choosing another category", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const selectCategory = vi.fn();
    render(<><ul aria-label="Categorías"><li><button onClick={selectCategory}>Budines</button></li></ul><ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} /></>);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.click(screen.getByRole("button", { name: "Budines" }));
    expect(confirm).toHaveBeenCalled();
    expect(selectCategory).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue("Torta nueva");
    confirm.mockRestore();
  });

  it("keeps the edited values if saving fails unexpectedly", async () => {
    updateProduct.mockRejectedValue(new Error("offline"));
    render(<ProductEdit product={{ id: "p1", name: "Torta", priceCents: 700000 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar Torta" }));
    fireEvent.change(screen.getByLabelText("Nombre del producto"), { target: { value: "Torta nueva" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("No se pudo guardar el producto. Probá de nuevo.")).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre del producto")).toHaveValue("Torta nueva");
  });
});
