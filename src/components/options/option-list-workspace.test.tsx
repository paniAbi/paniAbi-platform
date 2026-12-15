import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ create: vi.fn(), createOption: vi.fn(), renameList: vi.fn(), renameOption: vi.fn() }));
vi.mock("@/app/admin/opciones/actions", () => ({ createOptionList: mocks.create, renameOptionList: mocks.renameList }));
vi.mock("@/app/admin/opciones/option-actions", () => ({ createOption: mocks.createOption, renameOption: mocks.renameOption }));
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
  it("shows options within their list and lets Abril add another", async () => {
    mocks.createOption.mockResolvedValue({ success: true });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos", options: [{ id: "o", name: "Chocolate" }] }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    expect(screen.getByText("Chocolate")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Nombre de la opción para Rellenos"), { target: { value: "Dulce de leche" } });
    fireEvent.click(screen.getByRole("button", { name: "Agregar opción a Rellenos" }));
    await waitFor(() => expect(mocks.createOption).toHaveBeenCalledWith("a", { name: "Dulce de leche" }));
    expect(await screen.findByText("Opción agregada.")).toBeInTheDocument();
  });
  it("lets Abril rename a list and an option", async () => {
    mocks.renameList.mockResolvedValue({ success: true });
    mocks.renameOption.mockResolvedValue({ success: true });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos", options: [{ id: "o", name: "Chocolate" }] }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar lista Rellenos" }));
    fireEvent.change(screen.getByLabelText("Editar nombre de la lista Rellenos"), { target: { value: "Rellenos dulces" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar nombre de Rellenos" }));
    await waitFor(() => expect(mocks.renameList).toHaveBeenCalledWith("a", { name: "Rellenos dulces" }));
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.click(screen.getByRole("button", { name: "Editar opción Chocolate" }));
    fireEvent.change(screen.getByLabelText("Editar nombre de la opción Chocolate"), { target: { value: "Chocolate amargo" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar nombre de Chocolate" }));
    await waitFor(() => expect(mocks.renameOption).toHaveBeenCalledWith("a", "o", { name: "Chocolate amargo" }));
  });
  it("keeps the name entered when the server reports a duplicate", async () => {
    mocks.renameList.mockResolvedValue({ success: false, message: "Ya existe una lista con ese nombre." });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Editar lista Rellenos" }));
    fireEvent.change(screen.getByLabelText("Editar nombre de la lista Rellenos"), { target: { value: "Toppings" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar nombre de Rellenos" }));
    expect(await screen.findByText("Ya existe una lista con ese nombre.")).toBeInTheDocument();
    expect(screen.getByLabelText("Editar nombre de la lista Rellenos")).toHaveValue("Toppings");
  });
});
