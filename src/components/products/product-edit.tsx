"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { updateProduct } from "@/app/admin/productos/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productFormSchema, type ProductFormValues } from "@/lib/product-schema";
import type { ProductListItem } from "@/components/products/product-list";
import { formatPesos } from "@/lib/format-money";

export function ProductEdit({
  product,
}: {
  product: Pick<ProductListItem, "id" | "name" | "priceCents">;
}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [pendingValues, setPendingValues] = useState<ProductFormValues | null>(null);
  const [saving, setSaving] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting, isDirty } } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: { name: product.name, pricePesos: product.priceCents / 100 },
  });

  useEffect(() => {
    if (!open || !isDirty) return;
    function beforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    function guardNavigation(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || editorRef.current?.contains(target)) return;
      const leavesEdit = target.closest('a, [data-leaves-product-edit], ul[aria-label="Categorías"] button, [data-edit-product]');
      if (!leavesEdit) return;
      if (!window.confirm("Tenés cambios sin guardar. ¿Querés descartarlos?")) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      reset({ name: product.name, pricePesos: product.priceCents / 100 });
      setPendingValues(null);
      setOpen(false);
    }
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", guardNavigation, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", guardNavigation, true);
    };
  }, [open, isDirty, product.name, product.priceCents, reset]);

  async function save(values: ProductFormValues) {
    setMessage("");
    setSaving(true);
    let result: Awaited<ReturnType<typeof updateProduct>>;
    try {
      result = await updateProduct(product.id, values);
    } catch {
      setSaving(false);
      setPendingValues(null);
      setMessage("No se pudo guardar el producto. Probá de nuevo.");
      return;
    }
    setSaving(false);
    setPendingValues(null);
    if (!result.success && result.field === "name") {
      setError("name", { type: "server", message: result.message });
      return;
    }
    setMessage(result.success ? "Producto actualizado." : result.message);
    if (result.success) setOpen(false);
  }

  async function onSubmit(values: ProductFormValues) {
    if (Math.round(values.pricePesos * 100) !== product.priceCents) {
      setPendingValues(values);
      return;
    }
    await save(values);
  }

  function cancelEdit() {
    if (isDirty && !window.confirm("Tenés cambios sin guardar. ¿Querés descartarlos?")) return;
    reset({ name: product.name, pricePesos: product.priceCents / 100 });
    setPendingValues(null);
    setOpen(false);
  }

  const nameId = `edit-name-${product.id}`;
  const priceId = `edit-price-${product.id}`;
  return (
    <div className="mt-3" ref={editorRef}>
      <Button type="button" size="sm" variant="outline" data-edit-product aria-label={`Editar ${product.name}`} onClick={() => {
        if (open) { cancelEdit(); return; }
        if (!open) reset({ name: product.name, pricePesos: product.priceCents / 100 });
        setOpen(!open);
      }}>Editar</Button>
      {open && (
        <form className="mt-3 space-y-3" noValidate onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={Boolean(pendingValues) || saving} className="space-y-3">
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
          <Button type="button" size="sm" variant="outline" onClick={cancelEdit}>Cancelar edición</Button>
          </fieldset>
          {pendingValues && (
            <div role="group" aria-label="Confirmar precio" className="space-y-2">
              <p>Precio anterior: {formatPesos(product.priceCents)}</p>
              <p>Precio nuevo: {formatPesos(Math.round(pendingValues.pricePesos * 100))}</p>
              <Button type="button" size="sm" disabled={saving} onClick={() => void save(pendingValues)}>Confirmar cambio de precio</Button>
              <Button type="button" size="sm" variant="outline" disabled={saving} onClick={() => setPendingValues(null)}>Seguir editando</Button>
            </div>
          )}
        </form>
      )}
      <p aria-live="polite" className="text-status text-sm">{message}</p>
    </div>
  );
}
