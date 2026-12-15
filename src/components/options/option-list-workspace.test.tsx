import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ create: vi.fn() }));
vi.mock("@/app/admin/opciones/actions", () => ({ createOptionList: mocks.create }));
import { OptionListWorkspace } from "./option-list-workspace";

describe("general option lists", () => {
  it("explains how to create the first list", () => {
    render(<OptionListWorkspace lists={[]} />);
    expect(screen.getByText(/todavía no hay listas/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Crear lista" })).toBeInTheDocument();
  });
  it("lets Abril create an empty list", async () => {
    mocks.create.mockResolvedValue({ success: true });
    render(<OptionListWorkspace lists={[]} />);
    fireEvent.change(screen.getByLabelText("Nombre de la lista"), { target: { value: "Rellenos" } });
    fireEvent.click(screen.getByRole("button", { name: "Crear lista" }));
    await waitFor(() => expect(mocks.create).toHaveBeenCalledWith({ name: "Rellenos" }));
    expect(await screen.findByText("Lista creada.")).toBeInTheDocument();
  });
  it("lets Abril open several lists independently and see that they are empty", () => {
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }, { id: "b", name: "Toppings" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.click(screen.getByRole("button", { name: "Toppings" }));
    expect(screen.getAllByText(/todavía no tiene opciones/i)).toHaveLength(2);
  });
});
