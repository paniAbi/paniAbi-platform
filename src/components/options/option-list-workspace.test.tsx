import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  createOption: vi.fn(),
  renameList: vi.fn(),
  renameOption: vi.fn(),
  deleteList: vi.fn(),
  deleteOption: vi.fn(),
}));
vi.mock("@/app/admin/opciones/actions", () => ({
  createOptionList: mocks.create,
  renameOptionList: mocks.renameList,
  deleteOptionList: mocks.deleteList,
}));
vi.mock("@/app/admin/opciones/option-actions", () => ({
  createOption: mocks.createOption,
  renameOption: mocks.renameOption,
  deleteOption: mocks.deleteOption,
}));
import { OptionListWorkspace } from "./option-list-workspace";

describe("general option lists", () => {
  it("explains how to create the first list", () => {
    render(<OptionListWorkspace lists={[]} />);
    expect(screen.getByText(/todavía no hay listas/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Crear lista" }),
    ).toBeInTheDocument();
  });
  it("lets Abril create an empty list", async () => {
    mocks.create.mockResolvedValue({ success: true });
    render(<OptionListWorkspace lists={[]} />);
    fireEvent.change(screen.getByLabelText("Nombre de la lista"), {
      target: { value: "Rellenos" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Crear lista" }));
    await waitFor(() =>
      expect(mocks.create).toHaveBeenCalledWith({ name: "Rellenos" }),
    );
    expect(await screen.findByText("Lista creada.")).toBeInTheDocument();
  });
  it("keeps the list name and allows retrying after a connection failure", async () => {
    mocks.create
      .mockReset()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ success: true });
    render(<OptionListWorkspace lists={[]} />);
    fireEvent.change(screen.getByLabelText("Nombre de la lista"), {
      target: { value: "Rellenos" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Crear lista" }));
    expect(
      await screen.findByText("No se pudo guardar la lista. Probá de nuevo."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre de la lista")).toHaveValue("Rellenos");
    fireEvent.click(screen.getByRole("button", { name: "Crear lista" }));
    expect(await screen.findByText("Lista creada.")).toBeInTheDocument();
  });
  it("keeps the option name and allows retrying after a connection failure", async () => {
    mocks.createOption
      .mockReset()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ success: true });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.change(
      screen.getByLabelText("Nombre de la opción para Rellenos"),
      { target: { value: "Chocolate" } },
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar opción a Rellenos" }),
    );
    expect(
      await screen.findByText("No se pudo guardar la opción. Probá de nuevo."),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText("Nombre de la opción para Rellenos"),
    ).toHaveValue("Chocolate");
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar opción a Rellenos" }),
    );
    expect(await screen.findByText("Opción agregada.")).toBeInTheDocument();
  });
  it.each(["lista", "opción"] as const)(
    "keeps the edited %s name and allows retrying after a connection failure",
    async (kind) => {
      const rename = kind === "lista" ? mocks.renameList : mocks.renameOption;
      rename
        .mockReset()
        .mockRejectedValueOnce(new Error("offline"))
        .mockResolvedValueOnce({ success: true });
      render(
        <OptionListWorkspace
          lists={[
            {
              id: "a",
              name: "Rellenos",
              options: [{ id: "o", name: "Chocolate" }],
            },
          ]}
        />,
      );
      if (kind === "lista")
        fireEvent.click(
          screen.getByRole("button", { name: "Acciones de lista Rellenos" }),
        );
      else {
        fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
        fireEvent.click(
          screen.getByRole("button", { name: "Acciones de opción Chocolate" }),
        );
      }
      fireEvent.change(
        screen.getByDisplayValue(kind === "lista" ? "Rellenos" : "Chocolate"),
        { target: { value: "Nuevo nombre" } },
      );
      fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
      expect(
        await screen.findByText(
          `No se pudo guardar la ${kind}. Probá de nuevo.`,
        ),
      ).toBeInTheDocument();
      expect(screen.getByDisplayValue("Nuevo nombre")).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
      expect(
        await screen.findByText(
          kind === "lista" ? "Lista actualizada." : "Opción actualizada.",
        ),
      ).toBeInTheDocument();
    },
  );
  it("lets Abril open several lists independently and see that they are empty", () => {
    render(
      <OptionListWorkspace
        lists={[
          { id: "a", name: "Rellenos" },
          { id: "b", name: "Toppings" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.click(screen.getByRole("button", { name: "Toppings" }));
    expect(screen.getAllByText(/todavía no tiene opciones/i)).toHaveLength(2);
  });
  it("shows options within their list and lets Abril add another", async () => {
    mocks.createOption.mockResolvedValue({ success: true });
    render(
      <OptionListWorkspace
        lists={[
          {
            id: "a",
            name: "Rellenos",
            options: [{ id: "o", name: "Chocolate" }],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    expect(screen.getByText("Chocolate")).toBeInTheDocument();
    fireEvent.change(
      screen.getByLabelText("Nombre de la opción para Rellenos"),
      { target: { value: "Dulce de leche" } },
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar opción a Rellenos" }),
    );
    await waitFor(() =>
      expect(mocks.createOption).toHaveBeenCalledWith("a", {
        name: "Dulce de leche",
      }),
    );
    expect(await screen.findByText("Opción agregada.")).toBeInTheDocument();
  });
  it("lets Abril rename a list and an option", async () => {
    mocks.renameList.mockResolvedValue({ success: true });
    mocks.renameOption.mockResolvedValue({ success: true });
    render(
      <OptionListWorkspace
        lists={[
          {
            id: "a",
            name: "Rellenos",
            options: [{ id: "o", name: "Chocolate" }],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByText("Acciones de lista"));
    fireEvent.change(screen.getByDisplayValue("Rellenos"), {
      target: { value: "Rellenos dulces" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    await waitFor(() =>
      expect(mocks.renameList).toHaveBeenCalledWith("a", {
        name: "Rellenos dulces",
      }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Acciones de lista Rellenos" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.click(screen.getByText("Acciones"));
    fireEvent.change(screen.getByDisplayValue("Chocolate"), {
      target: { value: "Chocolate amargo" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    await waitFor(() =>
      expect(mocks.renameOption).toHaveBeenCalledWith("a", "o", {
        name: "Chocolate amargo",
      }),
    );
  });
  it("keeps the name entered when the server reports a duplicate", async () => {
    mocks.renameList.mockResolvedValue({
      success: false,
      message: "Ya existe una lista con ese nombre.",
    });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />);
    fireEvent.click(screen.getByText("Acciones de lista"));
    fireEvent.change(screen.getByDisplayValue("Rellenos"), {
      target: { value: "Toppings" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    expect(
      await screen.findByText("Ya existe una lista con ese nombre."),
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue("Toppings")).toBeInTheDocument();
  });
  it("replaces an old list warning when a new name is too long", async () => {
    mocks.create
      .mockReset()
      .mockResolvedValue({
        success: false,
        message: "Ya existe una lista con ese nombre.",
      });
    render(<OptionListWorkspace lists={[]} />);
    const input = screen.getByLabelText("Nombre de la lista");
    fireEvent.change(input, { target: { value: "Rellenos" } });
    fireEvent.click(screen.getByRole("button", { name: "Crear lista" }));
    expect(
      await screen.findByText("Ya existe una lista con ese nombre."),
    ).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "a".repeat(51) } });
    fireEvent.click(screen.getByRole("button", { name: "Crear lista" }));
    expect(await screen.findByText(/más de 50 caracteres/)).toBeInTheDocument();
    expect(
      screen.queryByText("Ya existe una lista con ese nombre."),
    ).not.toBeInTheDocument();
  });
  it("replaces an old option warning when a new name is too long", async () => {
    mocks.createOption
      .mockReset()
      .mockResolvedValue({
        success: false,
        message: "Ya existe una opción con ese nombre.",
      });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    const input = screen.getByLabelText("Nombre de la opción para Rellenos");
    fireEvent.change(input, { target: { value: "Chocolate" } });
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar opción a Rellenos" }),
    );
    expect(
      await screen.findByText("Ya existe una opción con ese nombre."),
    ).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "a".repeat(51) } });
    fireEvent.click(
      screen.getByRole("button", { name: "Agregar opción a Rellenos" }),
    );
    expect(await screen.findByText(/más de 50 caracteres/)).toBeInTheDocument();
    expect(
      screen.queryByText("Ya existe una opción con ese nombre."),
    ).not.toBeInTheDocument();
  });
  it("replaces an old rename warning when a new name is too long", async () => {
    mocks.renameList
      .mockReset()
      .mockResolvedValue({
        success: false,
        message: "Ya existe una lista con ese nombre.",
      });
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Acciones de lista Rellenos" }),
    );
    const input = screen.getByDisplayValue("Rellenos");
    fireEvent.change(input, { target: { value: "Toppings" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    expect(
      await screen.findByText("Ya existe una lista con ese nombre."),
    ).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "a".repeat(51) } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    expect(await screen.findByText(/más de 50 caracteres/)).toBeInTheDocument();
    expect(
      screen.queryByText("Ya existe una lista con ese nombre."),
    ).not.toBeInTheDocument();
  });
  it("discards an unsaved name when Abril cancels", () => {
    render(<OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Acciones de lista Rellenos" }),
    );
    fireEvent.change(screen.getByDisplayValue("Rellenos"), {
      target: { value: "Nuevo nombre" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Acciones de lista Rellenos" }),
    );
    expect(screen.getByDisplayValue("Rellenos")).toBeInTheDocument();
    expect(screen.queryByDisplayValue("Nuevo nombre")).not.toBeInTheDocument();
  });
  it("warns that deleting a list also deletes its options, and lets Abril cancel or confirm", async () => {
    mocks.deleteList.mockClear().mockResolvedValue({ success: true });
    render(
      <OptionListWorkspace
        lists={[
          {
            id: "a",
            name: "Rellenos",
            options: [{ id: "o", name: "Chocolate" }],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByText("Acciones de lista"));
    fireEvent.click(screen.getByRole("button", { name: "Borrar lista" }));
    expect(
      screen.getByText(
        /se borrarán definitivamente la lista y todas sus opciones/i,
      ),
    ).toBeInTheDocument();
    expect(mocks.deleteList).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancelar borrado" }));
    expect(mocks.deleteList).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Borrar lista" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirmar borrado" }));
    await waitFor(() => expect(mocks.deleteList).toHaveBeenCalledWith("a"));
  });
  it("confirms the selected option before deleting it", async () => {
    mocks.deleteOption.mockClear().mockResolvedValue({ success: true });
    render(
      <OptionListWorkspace
        lists={[
          {
            id: "a",
            name: "Rellenos",
            options: [{ id: "o", name: "Chocolate" }],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.click(screen.getByText("Acciones"));
    fireEvent.click(screen.getByRole("button", { name: "Borrar opción" }));
    expect(
      screen.getByText(/se borrará definitivamente la opción Chocolate/i),
    ).toBeInTheDocument();
    expect(mocks.deleteOption).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Confirmar borrado" }));
    await waitFor(() =>
      expect(mocks.deleteOption).toHaveBeenCalledWith("a", "o"),
    );
  });
  it("keeps the list deletion confirmation visible after the list disappears", async () => {
    mocks.deleteList.mockReset().mockResolvedValue({ success: true });
    const { rerender } = render(
      <OptionListWorkspace lists={[{ id: "a", name: "Rellenos" }]} />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Acciones de lista Rellenos" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Borrar lista" }));
    expect(
      screen.getByRole("button", { name: "Confirmar borrado" }),
    ).toHaveClass("text-destructive");
    fireEvent.click(screen.getByRole("button", { name: "Confirmar borrado" }));
    await screen.findByText("Lista borrada.");
    rerender(<OptionListWorkspace lists={[]} />);
    expect(screen.getByText("Lista borrada.")).toBeInTheDocument();
  });
  it("keeps the option deletion confirmation visible after the option disappears", async () => {
    mocks.deleteOption.mockReset().mockResolvedValue({ success: true });
    const { rerender } = render(
      <OptionListWorkspace
        lists={[
          {
            id: "a",
            name: "Rellenos",
            options: [{ id: "o", name: "Chocolate" }],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Rellenos" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Acciones de opción Chocolate" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Borrar opción" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirmar borrado" }));
    await screen.findByText("Opción borrada.");
    rerender(
      <OptionListWorkspace
        lists={[{ id: "a", name: "Rellenos", options: [] }]}
      />,
    );
    expect(screen.getByText("Opción borrada.")).toBeInTheDocument();
  });
});
