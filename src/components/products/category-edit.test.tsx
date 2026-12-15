import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ update: vi.fn() }));
vi.mock("@/app/admin/productos/category-edit-actions", () => ({
  updateCategory: mocks.update,
}));
import { CategoryEdit } from "./category-edit";

describe("category editing", () => {
  beforeEach(() => vi.clearAllMocks());
  it("lets Abril edit the name and state in one place", async () => {
    mocks.update.mockResolvedValue({ success: true });
    render(
      <CategoryEdit
        category={{ id: "category", name: "Tortas", isActive: true }}
        availableProductCount={2}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), {
      target: { value: "Tortas y tartas" },
    });
    fireEvent.change(screen.getByLabelText("Estado de la categoría"), {
      target: { value: "false" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(/2 productos disponibles/),
    ).toBeInTheDocument();
    expect(mocks.update).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole("button", { name: "Confirmar desactivación" }),
    );
    await waitFor(() =>
      expect(mocks.update).toHaveBeenCalledWith("category", {
        name: "Tortas y tartas",
        isActive: false,
      }),
    );
  });
  it("shows the duplicate-name warning and keeps the edit", async () => {
    mocks.update.mockResolvedValue({
      success: false,
      message: "Ya existe una categoría con ese nombre.",
    });
    render(
      <CategoryEdit
        category={{ id: "category", name: "Tortas", isActive: true }}
        availableProductCount={0}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), {
      target: { value: "Budines" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText("Ya existe una categoría con ese nombre."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la categoría")).toHaveValue(
      "Budines",
    );
  });
  it("warns about a name longer than 50 characters and keeps it for correction", async () => {
    render(
      <CategoryEdit
        category={{ id: "category", name: "Tortas", isActive: true }}
        availableProductCount={0}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    const name = "a".repeat(51);
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), {
      target: { value: name },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(
        "El nombre no puede tener más de 50 caracteres. Achicalo.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la categoría")).toHaveValue(name);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("lets Abril cancel deactivation and keep editing the new name", async () => {
    render(
      <CategoryEdit
        category={{ id: "category", name: "Tortas", isActive: true }}
        availableProductCount={0}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), {
      target: { value: "Tortas y tartas" },
    });
    fireEvent.change(screen.getByLabelText("Estado de la categoría"), {
      target: { value: "false" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(/0 productos disponibles/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/todos sus productos dejarán de verse/),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Seguir editando" }));
    expect(mocks.update).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Nombre de la categoría")).toHaveValue(
      "Tortas y tartas",
    );
  });
  it("keeps the category editable and allows retrying after a connection failure", async () => {
    mocks.update
      .mockRejectedValueOnce(new Error("Connection lost"))
      .mockResolvedValueOnce({ success: true });
    render(
      <CategoryEdit
        category={{ id: "category", name: "Tortas", isActive: true }}
        availableProductCount={0}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar categoría" }));
    fireEvent.change(screen.getByLabelText("Nombre de la categoría"), {
      target: { value: "Tartas" },
    });
    fireEvent.change(screen.getByLabelText("Estado de la categoría"), {
      target: { value: "false" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Confirmar desactivación" }),
    );
    expect(
      await screen.findByText(
        "No se pudo guardar la categoría. Probá de nuevo.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la categoría")).toHaveValue(
      "Tartas",
    );
    expect(
      screen.getByRole("button", { name: "Guardar cambios" }),
    ).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Confirmar desactivación" }),
    );
    expect(
      await screen.findByText("Categoría actualizada."),
    ).toBeInTheDocument();
  });
});
