import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { setProductAvailability } = vi.hoisted(() => ({
  setProductAvailability: vi.fn(),
}));
vi.mock("@/app/admin/productos/product-availability-actions", () => ({
  setProductAvailability,
}));

import { ProductAvailability } from "@/components/products/product-availability";

describe("ProductAvailability", () => {
  beforeEach(() => {
    setProductAvailability.mockReset();
  });

  it("offers to mark an available product as unavailable", async () => {
    setProductAvailability.mockResolvedValue({ success: true });
    render(<ProductAvailability productId="p1" isActive />);

    fireEvent.click(
      screen.getByRole("button", { name: "Marcar como no disponible" }),
    );

    expect(
      await screen.findByText("Producto marcado como no disponible."),
    ).toBeInTheDocument();
    expect(setProductAvailability).toHaveBeenCalledWith({
      productId: "p1",
      isActive: false,
    });
  });

  it("offers to mark an unavailable product as available again", async () => {
    setProductAvailability.mockResolvedValue({ success: true });
    render(<ProductAvailability productId="p1" isActive={false} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Marcar como disponible" }),
    );

    expect(
      await screen.findByText("Producto marcado como disponible."),
    ).toBeInTheDocument();
    expect(setProductAvailability).toHaveBeenCalledWith({
      productId: "p1",
      isActive: true,
    });
  });

  it("shows the warning when the change is not saved", async () => {
    setProductAvailability.mockResolvedValue({
      success: false,
      message: "Tenés que entrar para guardar cambios.",
    });
    render(<ProductAvailability productId="p1" isActive />);

    fireEvent.click(
      screen.getByRole("button", { name: "Marcar como no disponible" }),
    );

    expect(
      await screen.findByText("Tenés que entrar para guardar cambios."),
    ).toBeInTheDocument();
  });

  it("warns when saving fails unexpectedly", async () => {
    setProductAvailability.mockRejectedValue(new Error("offline"));
    render(<ProductAvailability productId="p1" isActive />);

    fireEvent.click(
      screen.getByRole("button", { name: "Marcar como no disponible" }),
    );

    expect(
      await screen.findByText("No se pudo guardar el cambio. Probá de nuevo."),
    ).toBeInTheDocument();
  });
});
