import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ create: vi.fn(), update: vi.fn() }));
vi.mock("@/app/admin/productos/presentation-actions", () => ({
  createPresentation: mocks.create,
  updatePresentation: mocks.update,
}));
import { PresentationList } from "./presentation-list";

describe("product presentations", () => {
  it("keeps invalid servings when adding and accepts a decimal comma", async () => {
    mocks.create.mockReset().mockResolvedValue({ success: true });
    render(<PresentationList productId="p1" presentations={[]} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Chica" },
    });
    const input = screen.getByLabelText("Porciones (opcional)");
    fireEvent.change(input, { target: { value: "1-2" } });
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar presentación" }),
    );
    expect(
      await screen.findByText(
        "Ingresá una cantidad de porciones mayor que cero.",
      ),
    ).toBeInTheDocument();
    expect(input).toHaveValue("1-2");
    expect(mocks.create).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "2,5" } });
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar presentación" }),
    );
    expect(
      await screen.findByText("Presentación agregada."),
    ).toBeInTheDocument();
    expect(mocks.create).toHaveBeenCalledWith("p1", {
      name: "Chica",
      servings: "2.5",
      units: "",
    });
  });
  it("keeps invalid units instead of replacing the saved quantity", async () => {
    mocks.update.mockReset();
    render(
      <PresentationList
        productId="p1"
        presentations={[
          { id: "a", name: "Chica", isActive: true, servings: 2.5, units: 12 },
        ]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar Chica" }));
    expect(screen.getByLabelText("Porciones (opcional)")).toHaveValue("2,5");
    const input = screen.getByLabelText("Unidades (opcional)");
    fireEvent.change(input, { target: { value: "10-12" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(
        "Ingresá una cantidad de unidades entera y mayor que cero.",
      ),
    ).toBeInTheDocument();
    expect(input).toHaveValue("10-12");
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("warns before deactivating the final available presentation and keeps edits when cancelled", async () => {
    mocks.update.mockReset().mockResolvedValue({ success: true });
    render(
      <PresentationList
        productId="p1"
        presentations={[
          { id: "a", name: "Chica", isActive: true, servings: 2, units: null },
          {
            id: "b",
            name: "Grande",
            isActive: false,
            servings: null,
            units: null,
          },
        ]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar Chica" }));
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Mediana" },
    });
    fireEvent.change(screen.getByLabelText("Disponibilidad"), {
      target: { value: "false" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(/producto se verá como no disponible/i),
    ).toBeInTheDocument();
    expect(mocks.update).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Seguir editando" }));
    expect(screen.getByLabelText("Nombre de la presentación")).toHaveValue(
      "Mediana",
    );
    expect(screen.getByLabelText("Disponibilidad")).toHaveValue("false");
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Confirmar y guardar" }),
    );
    expect(
      await screen.findByText("Presentación actualizada."),
    ).toBeInTheDocument();
    expect(mocks.update).toHaveBeenCalledWith(
      "p1",
      "a",
      { name: "Mediana", servings: "2", units: "", isActive: "false" },
      true,
    );
  });
  it("saves availability and other edits together and allows reactivation", async () => {
    mocks.update.mockReset().mockResolvedValue({ success: true });
    const presentation = {
      id: "a",
      name: "Chica",
      isActive: true,
      servings: 2,
      units: 1,
    };
    const other = {
      id: "b",
      name: "Grande",
      isActive: true,
      servings: null,
      units: null,
    };
    const { rerender } = render(
      <PresentationList productId="p1" presentations={[presentation, other]} />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar Chica" }));
    fireEvent.change(screen.getByLabelText("Disponibilidad"), {
      target: { value: "false" },
    });
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Mediana" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText("Presentación actualizada."),
    ).toBeInTheDocument();
    expect(mocks.update).toHaveBeenCalledWith("p1", "a", {
      name: "Mediana",
      servings: "2",
      units: "1",
      isActive: "false",
    });
    rerender(
      <PresentationList
        productId="p1"
        presentations={[
          { ...presentation, name: "Mediana", isActive: false },
          other,
        ]}
      />,
    );
    expect(screen.getByText("No disponible")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Editar Mediana" }));
    expect(screen.getByLabelText("Porciones (opcional)")).toHaveValue("2");
    expect(screen.getByLabelText("Unidades (opcional)")).toHaveValue("1");
    fireEvent.change(screen.getByLabelText("Disponibilidad"), {
      target: { value: "true" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText("Presentación actualizada."),
    ).toBeInTheDocument();
    expect(mocks.update).toHaveBeenLastCalledWith("p1", "a", {
      name: "Mediana",
      servings: "2",
      units: "1",
      isActive: "true",
    });
  });
  it("protects an unfinished edit when leaving the product section", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const selectCategory = vi.fn();
    render(
      <>
        <ul aria-label="Categorías">
          <li>
            <button onClick={selectCategory}>Budines</button>
          </li>
        </ul>
        <PresentationList
          productId="p1"
          presentations={[
            {
              id: "a",
              name: "Chica",
              isActive: true,
              servings: null,
              units: null,
            },
          ]}
        />
      </>,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar Chica" }));
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Mediana" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Budines" }));
    expect(confirm).toHaveBeenCalled();
    expect(selectCategory).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Nombre de la presentación")).toHaveValue(
      "Mediana",
    );
    confirm.mockRestore();
  });
  it("keeps edited presentation values when saving fails", async () => {
    mocks.update.mockReset().mockRejectedValueOnce(new Error("offline"));
    render(
      <PresentationList
        productId="p1"
        presentations={[
          {
            id: "a",
            name: "Chica",
            isActive: true,
            servings: null,
            units: null,
          },
        ]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar Chica" }));
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Mediana" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText(
        "No se pudo guardar la presentación. Probá de nuevo.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la presentación")).toHaveValue(
      "Mediana",
    );
    expect(
      screen.getByRole("button", { name: "Guardar cambios" }),
    ).toBeEnabled();
  });
  it("edits name and quantities together and asks before discarding changes", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    mocks.update.mockReset().mockResolvedValue({ success: true });
    render(
      <PresentationList
        productId="p1"
        presentations={[
          { id: "a", name: "Chica", isActive: true, servings: 2, units: null },
        ]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar Chica" }));
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Mediana" },
    });
    fireEvent.change(screen.getByLabelText("Porciones (opcional)"), {
      target: { value: "4.5" },
    });
    fireEvent.change(screen.getByLabelText("Unidades (opcional)"), {
      target: { value: "2" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Cancelar edición" }));
    expect(confirm).toHaveBeenCalled();
    expect(screen.getByLabelText("Nombre de la presentación")).toHaveValue(
      "Mediana",
    );
    fireEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(
      await screen.findByText("Presentación actualizada."),
    ).toBeInTheDocument();
    expect(mocks.update).toHaveBeenCalledWith("p1", "a", {
      name: "Mediana",
      servings: "4.5",
      units: "2",
      isActive: "true",
    });
    confirm.mockRestore();
  });
  it("shows whether a product has presentations without opening them", () => {
    const one = {
      id: "a",
      name: "Chica",
      isActive: true,
      servings: null,
      units: null,
    };
    const { rerender } = render(
      <PresentationList productId="p1" presentations={[]} />,
    );
    expect(screen.getByText("Sin presentaciones")).toBeInTheDocument();
    rerender(<PresentationList productId="p1" presentations={[one]} />);
    expect(screen.getByText("1 presentación")).toBeInTheDocument();
    rerender(
      <PresentationList
        productId="p1"
        presentations={[
          one,
          { ...one, id: "b", name: "Grande", isActive: false },
        ]}
      />,
    );
    expect(screen.getByText("2 presentaciones")).toBeInTheDocument();
    expect(screen.queryByText("Chica")).not.toBeInTheDocument();
  });
  it("explains how to add the first presentation", () => {
    render(<PresentationList productId="p1" presentations={[]} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    expect(
      screen.getByText(/todavía no tiene presentaciones/i),
    ).toBeInTheDocument();
  });
  it("shows saved presentations and their states", () => {
    render(
      <PresentationList
        productId="p1"
        presentations={[
          {
            id: "a",
            name: "Chica",
            isActive: true,
            servings: 2.5,
            units: null,
          },
          {
            id: "b",
            name: "Grande",
            isActive: false,
            servings: null,
            units: 12,
          },
        ]}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    expect(screen.getByText("Chica")).toBeInTheDocument();
    expect(screen.getByText("Grande")).toBeInTheDocument();
    expect(screen.getByText("Disponible")).toBeInTheDocument();
    expect(screen.getByText("No disponible")).toBeInTheDocument();
  });
  it("keeps entered values if the connection fails and lets Abril try again", async () => {
    mocks.create
      .mockReset()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ success: true });
    render(<PresentationList productId="p1" presentations={[]} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Tamaños y presentaciones" }),
    );
    fireEvent.change(screen.getByLabelText("Nombre de la presentación"), {
      target: { value: "Chica" },
    });
    fireEvent.change(screen.getByLabelText("Porciones (opcional)"), {
      target: { value: "2.5" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar presentación" }),
    );
    expect(
      await screen.findByText(
        "No se pudo guardar la presentación. Probá de nuevo.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la presentación")).toHaveValue(
      "Chica",
    );
    expect(screen.getByLabelText("Porciones (opcional)")).toHaveValue("2.5");
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar presentación" }),
    );
    expect(
      await screen.findByText("Presentación agregada."),
    ).toBeInTheDocument();
  });
});
