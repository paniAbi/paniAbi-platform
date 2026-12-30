"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  productFormSchema,
  type ProductFormValues,
} from "@/lib/product-schema";
import { createProduct } from "@/app/admin/productos/actions";

type ProductFormProps = {
  categoryId: string | null;
  categoryName: string;
  categoryIsActive?: boolean;
};

export function ProductForm({
  categoryId,
  categoryName,
  categoryIsActive = true,
}: ProductFormProps) {
  const [message, setMessage] = useState("");
  const [pendingValues, setPendingValues] = useState<ProductFormValues | null>(
    null,
  );
  const [saving, setSaving] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: { name: "", pricePesos: 0, categoryId },
  });

  async function save(values: ProductFormValues) {
    setMessage("");
    setSaving(true);
    try {
      const result = await createProduct({ ...values, categoryId });

      if (result.success) {
        reset();
        setMessage(`Producto agregado a ${categoryName}.`);
        return;
      }

      if (result.field === "name") {
        setError("name", { type: "server", message: result.message });
        return;
      }
      setMessage(result.message);
    } catch {
      setMessage("No se pudo guardar el producto. Probá de nuevo.");
    } finally {
      setSaving(false);
      setPendingValues(null);
    }
  }
  async function onSubmit(values: ProductFormValues) {
    if (!categoryIsActive) {
      setPendingValues(values);
      return;
    }
    await save(values);
  }

  return (
    <form className="space-y-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <fieldset
        disabled={Boolean(pendingValues) || saving}
        className="space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="product-name">Nombre del producto</Label>
          <Input
            id="product-name"
            autoComplete="off"
            placeholder="Por ejemplo, Budín de limón"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "product-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p
              id="product-name-error"
              aria-live="polite"
              className="text-destructive text-sm"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="product-price">Precio en pesos</Label>
          <div className="relative">
            <span className="text-subtle pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm">
              $
            </span>
            <Input
              id="product-price"
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              className="pl-7"
              aria-invalid={Boolean(errors.pricePesos)}
              aria-describedby={
                errors.pricePesos ? "product-price-error" : undefined
              }
              {...register("pricePesos", { valueAsNumber: true })}
            />
          </div>
          {errors.pricePesos && (
            <p id="product-price-error" className="text-destructive text-sm">
              {errors.pricePesos.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand hover:bg-brand-hover h-10 w-full rounded-md text-white"
        >
          {isSubmitting ? (
            <LoaderCircle aria-hidden="true" className="animate-spin" />
          ) : (
            <Plus aria-hidden="true" />
          )}
          Guardar producto
        </Button>
      </fieldset>
      {pendingValues && (
        <div
          role="group"
          aria-label="Categoría desactivada"
          className="space-y-2"
        >
          <p>
            Esta categoría está desactivada. El producto no se verá en la página
            pública mientras permanezca en ella. Su disponibilidad individual no
            cambiará.
          </p>
          <Button
            type="button"
            disabled={saving}
            onClick={() => void save(pendingValues)}
          >
            Confirmar y guardar
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={saving}
            onClick={() => setPendingValues(null)}
          >
            Seguir editando
          </Button>
        </div>
      )}
      <p aria-live="polite" className="text-status min-h-5 text-sm">
        {message}
      </p>
    </form>
  );
}
