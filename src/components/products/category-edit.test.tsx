import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ update: vi.fn() }));
vi.mock("@/app/admin/productos/category-edit-actions", () => ({ updateCategory: mocks.update }));
import { CategoryEdit } from "./category-edit";

describe("category editing", () => {
  it("lets Abril edit the name and state in one place", async () => {
    mocks.update.mockResolvedValue({ success: true });
    render(<CategoryEdit category={{ id: "category", name: "Tortas", isActive: true }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), { target: { value: "Tortas y tartas" } });
    fireEvent.change(screen.getByLabelText("Estado de la categoría"), { target: { value: "false" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    await waitFor(() => expect(mocks.update).toHaveBeenCalledWith("category", { name: "Tortas y tartas", isActive: false }));
  });
  it("shows the duplicate-name warning and keeps the edit", async () => {
    mocks.update.mockResolvedValue({ success: false, message: "Ya existe una categoría con ese nombre." });
    render(<CategoryEdit category={{ id: "category", name: "Tortas", isActive: true }} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), { target: { value: "Budines" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(await screen.findByText("Ya existe una categoría con ese nombre.")).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la categoría")).toHaveValue("Budines");
  });
});
