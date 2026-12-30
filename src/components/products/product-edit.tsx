"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog } from "@base-ui/react/dialog";
import { Controller, useForm } from "react-hook-form";
import { updateProduct } from "@/app/admin/productos/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productFormSchema, type ProductFormValues } from "@/lib/product-schema";
import type { ProductListItem } from "@/components/products/product-list";
import type { CategoryListItem } from "@/components/products/category-list";
import { formatPesos } from "@/lib/format-money";

export function ProductEdit({
  product,
  categories,
  currentCategoryId,
  onProductMoved,
}: {
  product: Pick<ProductListItem, "id" | "name" | "priceCents"> & Partial<Pick<ProductListItem, "isActive">>;
  categories?: CategoryListItem[];
  currentCategoryId?: string | null;
  onProductMoved?: (categoryId: string | null) => void;
}) {
  const defaults = useMemo(() => ({ name: product.name, pricePesos: product.priceCents / 100, ...(categories && { categoryId: currentCategoryId ?? null, isActive: product.isActive ?? true }) }), [product.name, product.priceCents, product.isActive, currentCategoryId, categories]);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [pendingValues, setPendingValues] = useState<ProductFormValues | null>(null);
  const [saving, setSaving] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const { control, register, handleSubmit, reset, setError, formState: { errors, isSubmitting, isDirty } } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: defaults,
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
      reset(defaults);
      setPendingValues(null);
      setOpen(false);
    }
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", guardNavigation, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", guardNavigation, true);
    };
  }, [open, isDirty, defaults, reset]);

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
    if (result.success) {
      if (currentCategoryId !== undefined && values.categoryId !== undefined && values.categoryId !== currentCategoryId) onProductMoved?.(values.categoryId);
      setOpen(false);
    }
  }

  async function onSubmit(values: ProductFormValues) {
    const inactiveCategory = values.categoryId !== currentCategoryId && categories?.find((category) => category.id === values.categoryId)?.isActive === false;
    if (Math.round(values.pricePesos * 100) !== product.priceCents || inactiveCategory) {
      setPendingValues(values);
      return;
    }
    await save(values);
  }

  function cancelEdit() {
    if (isDirty && !window.confirm("Tenés cambios sin guardar. ¿Querés descartarlos?")) return;
    reset(defaults);
    setPendingValues(null);
    setOpen(false);
  }

  const nameId = `edit-name-${product.id}`;
  const priceId = `edit-price-${product.id}`;
  const categoryId = `edit-category-${product.id}`;
  const availabilityId = `edit-availability-${product.id}`;
  return (
    <div className="mt-3" ref={editorRef}>
      <Button type="button" size="sm" variant="outline" data-edit-product aria-label={`Editar ${product.name}`} onClick={() => {
        if (open) { cancelEdit(); return; }
        if (!open) reset(defaults);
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
          {categories && (
            <>
              <div>
                <Label htmlFor={categoryId}>Categoría</Label>
                <select id={categoryId} {...register("categoryId", { setValueAs: (value) => value || null })} className="border-line-divider text-ink h-10 w-full rounded-lg border bg-white px-2">
                  <option value="">Sin categoría</option>
                  {categories.map((category) => <option key={category.id} value={category.id}>{category.name}{category.isActive === false ? " (Desactivada)" : ""}</option>)}
                </select>
              </div>
              <div>
                <Label htmlFor={availabilityId}>Disponibilidad</Label>
                <Controller control={control} name="isActive" render={({ field }) => (
                  <select id={availabilityId} name={field.name} ref={field.ref} onBlur={field.onBlur} value={field.value === false ? "unavailable" : "available"} onChange={(event) => field.onChange(event.target.value === "available")} className="border-line-divider text-ink h-10 w-full rounded-lg border bg-white px-2">
                    <option value="available">Disponible</option>
                    <option value="unavailable">No disponible</option>
                  </select>
                )} />
              </div>
            </>
          )}
          <Button type="submit" size="sm" disabled={isSubmitting}>Guardar cambios</Button>
          <Button type="button" size="sm" variant="outline" onClick={cancelEdit}>Cancelar edición</Button>
          </fieldset>
          {pendingValues && (
            <Dialog.Root open onOpenChange={(isOpen) => { if (!isOpen && !saving) setPendingValues(null); }}>
              <Dialog.Portal>
                <Dialog.Backdrop className="bg-ink/50 fixed inset-0 z-50" />
                <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4">
                  <Dialog.Popup className="border-line text-ink shadow-card max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-lg border bg-white p-5">
                    <Dialog.Title className="text-lg font-semibold">Confirmar cambios</Dialog.Title>
                    <Dialog.Description className="mt-2">Revisá los cambios antes de guardar.</Dialog.Description>
                    <div className="mt-4 space-y-2">
                      {Math.round(pendingValues.pricePesos * 100) !== product.priceCents && <><p>Precio anterior: {formatPesos(product.priceCents)}</p><p>Precio nuevo: {formatPesos(Math.round(pendingValues.pricePesos * 100))}</p></>}
                      {pendingValues.categoryId !== currentCategoryId && categories?.find((category) => category.id === pendingValues.categoryId)?.isActive === false && <p>Esta categoría está desactivada. El producto no se verá en la página pública mientras permanezca en ella. El cambio de categoría no modifica la disponibilidad que elijas.</p>}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Button type="button" size="sm" disabled={saving} onClick={() => void save(pendingValues)}>Confirmar y guardar</Button>
                      <Button type="button" size="sm" variant="outline" disabled={saving} onClick={() => setPendingValues(null)}>Seguir editando</Button>
                    </div>
                  </Dialog.Popup>
                </Dialog.Viewport>
              </Dialog.Portal>
            </Dialog.Root>
          )}
        </form>
      )}
      <p aria-live="polite" className="text-status text-sm">{message}</p>
    </div>
  );
}
