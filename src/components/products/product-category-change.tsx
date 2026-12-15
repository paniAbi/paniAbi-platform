"use client";

import { useState } from "react";
import { changeProductCategory } from "@/app/admin/productos/product-category-actions";
import type { CategoryListItem } from "@/components/products/category-list";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type ProductCategoryChangeProps = {
  productId: string;
  currentCategoryId: string | null;
  categories: CategoryListItem[];
};

export function ProductCategoryChange({
  productId,
  currentCategoryId,
  categories,
}: ProductCategoryChangeProps) {
  const [categoryId, setCategoryId] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const availableCategories = categories.filter(
    (category) => category.id !== currentCategoryId,
  );

  async function save() {
    setIsSaving(true);
    setMessage("");
    try {
      const result = await changeProductCategory({
        productId,
        categoryId: categoryId === "uncategorized" ? null : categoryId,
      });
      if (result.success) {
        setCategoryId("");
        setMessage("Categoría actualizada.");
        return;
      }

      setMessage(result.message);
    } catch {
      setMessage(
        "No se pudo guardar la categoría del producto. Probá de nuevo.",
      );
    } finally {
      setIsSaving(false);
      setConfirming(false);
    }
  }
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!categoryId) return;
    if (
      availableCategories.find((category) => category.id === categoryId)
        ?.isActive === false
    ) {
      setConfirming(true);
      return;
    }
    await save();
  }

  return (
    <form className="mt-3 flex flex-wrap items-end gap-2" onSubmit={onSubmit}>
      <div className="grid gap-1">
        <Label htmlFor={`product-category-${productId}`} className="text-xs">
          Cambiar categoría a…
        </Label>
        <select
          id={`product-category-${productId}`}
          value={categoryId}
          disabled={confirming || isSaving}
          onChange={(event) => setCategoryId(event.target.value)}
          className="border-line-divider text-ink h-8 rounded-lg border bg-white px-2 text-sm"
        >
          <option value="" disabled>
            Elegí una categoría
          </option>
          {availableCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
              {category.isActive === false && " (Desactivada)"}
            </option>
          ))}
          {currentCategoryId !== null && (
            <option value="uncategorized">Sin categoría</option>
          )}
        </select>
      </div>
      <Button
        type="submit"
        size="sm"
        data-leaves-product-edit
        disabled={!categoryId || isSaving || confirming}
      >
        Confirmar cambio
      </Button>
      {confirming && (
        <div
          role="group"
          aria-label="Categoría desactivada"
          className="w-full space-y-2"
        >
          <p>
            Esta categoría está desactivada. El producto no se verá en la página
            pública mientras permanezca en ella. Su disponibilidad individual no
            cambiará.
          </p>
          <Button
            type="button"
            size="sm"
            data-leaves-product-edit
            disabled={isSaving}
            onClick={() => void save()}
          >
            Confirmar y guardar
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={isSaving}
            onClick={() => setConfirming(false)}
          >
            Seguir editando
          </Button>
        </div>
      )}
      <p aria-live="polite" className="text-status text-sm">
        {message}
      </p>
    </form>
  );
}
