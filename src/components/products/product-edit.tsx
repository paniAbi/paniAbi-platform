"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { updateProduct } from "@/app/admin/productos/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productFormSchema, type ProductFormValues } from "@/lib/product-schema";
import type { ProductListItem } from "@/components/products/product-list";

export function ProductEdit({ product }: { product: ProductListItem }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: { name: product.name, pricePesos: product.priceCents / 100 },
  });

  async function onSubmit(values: ProductFormValues) {
    setMessage("");
    const result = await updateProduct(product.id, values);
    if (!result.success && result.field === "name") {
      setError("name", { type: "server", message: result.message });
      return;
    }
    setMessage(result.success ? "Producto actualizado." : result.message);
    if (result.success) setOpen(false);
  }

  const nameId = `edit-name-${product.id}`;
  const priceId = `edit-price-${product.id}`;
  return (
    <div className="mt-3">
      <Button type="button" size="sm" variant="outline" aria-label={`Editar ${product.name}`} onClick={() => {
        if (!open) reset({ name: product.name, pricePesos: product.priceCents / 100 });
        setOpen(!open);
      }}>Editar</Button>
      {open && (
        <form className="mt-3 space-y-3" noValidate onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label htmlFor={nameId}>Nombre del producto</Label>
            <Input id={nameId} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${nameId}-error` : undefined} {...register("name")} />
            {errors.name && <p id={`${nameId}-error`} aria-live="polite" className="text-destructive text-sm">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor={priceId}>Precio en pesos</Label>
            <Input id={priceId} type="number" min="0.01" step="0.01" aria-invalid={Boolean(errors.pricePesos)} aria-describedby={errors.pricePesos ? `${priceId}-error` : undefined} {...register("pricePesos", { valueAsNumber: true })} />
            {errors.pricePesos && <p id={`${priceId}-error`} aria-live="polite" className="text-destructive text-sm">{errors.pricePesos.message}</p>}
          </div>
          <Button type="submit" size="sm" disabled={isSubmitting}>Guardar cambios</Button>
        </form>
      )}
      <p aria-live="polite" className="text-status text-sm">{message}</p>
    </div>
  );
}
