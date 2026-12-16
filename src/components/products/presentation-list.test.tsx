import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ create: vi.fn() }));
vi.mock("@/app/admin/productos/presentation-actions", () => ({
  createPresentation: mocks.create,
}));
import { PresentationList } from "./presentation-list";

describe("product presentations", () => {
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
    expect(screen.getByLabelText("Porciones (opcional)")).toHaveValue(2.5);
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar presentación" }),
    );
    expect(
      await screen.findByText("Presentación agregada."),
    ).toBeInTheDocument();
  });
});
