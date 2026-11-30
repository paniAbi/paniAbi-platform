"use client";

import { useState } from "react";
import { setProductAvailability } from "@/app/admin/productos/product-availability-actions";
import { Button } from "@/components/ui/button";

type ProductAvailabilityProps = {
  productId: string;
  isActive: boolean;
};

export function ProductAvailability({
  productId,
  isActive,
}: ProductAvailabilityProps) {
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function onClick() {
    const nextIsActive = !isActive;
    setIsSaving(true);
    setMessage("");

    try {
      const result = await setProductAvailability({
        productId,
        isActive: nextIsActive,
      });
      setMessage(
        result.success
          ? nextIsActive
            ? "Producto marcado como disponible."
            : "Producto marcado como no disponible."
          : result.message,
      );
    } catch {
      setMessage("No se pudo guardar el cambio. Probá de nuevo.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={isSaving}
        onClick={onClick}
      >
        {isActive ? "Marcar como no disponible" : "Marcar como disponible"}
      </Button>
      <p aria-live="polite" className="text-status text-sm">
        {message}
      </p>
    </div>
  );
}
