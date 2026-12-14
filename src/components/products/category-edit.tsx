"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { updateCategory } from "@/app/admin/productos/category-edit-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categoryEditSchema, type CategoryEditValues } from "@/lib/category-schema";

export function CategoryEdit({ category }: { category: { id: string; name: string; isActive: boolean } }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CategoryEditValues>({
    resolver: zodResolver(categoryEditSchema),
    defaultValues: { name: category.name, isActive: category.isActive },
  });
  async function save(values: CategoryEditValues) {
    setMessage("");
    const result = await updateCategory(category.id, values);
    if (!result.success) { setMessage(result.message); return; }
    reset(values);
    setOpen(false);
    setMessage("Categoría actualizada.");
  }
  return (
    <div className="mt-3">
      <Button type="button" variant="outline" onClick={() => {
        reset({ name: category.name, isActive: category.isActive });
        setMessage("");
        setOpen(!open);
      }}>Editar categoría</Button>
      {open && <form className="mt-3 space-y-3" noValidate onSubmit={handleSubmit(save)}>
        <h2 className="text-ink font-semibold">Editar categoría: {category.name}</h2>
        <div>
          <Label htmlFor="edit-category-name">Nombre de la categoría</Label>
          <Input id="edit-category-name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "edit-category-name-error" : undefined} {...register("name")} />
          {errors.name && <p id="edit-category-name-error" className="text-destructive text-sm">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="edit-category-state">Estado de la categoría</Label>
          <select id="edit-category-state" className="border-line w-full rounded-md border p-2" {...register("isActive", { setValueAs: (value) => value === "true" })}>
            <option value="true">Activa</option>
            <option value="false">Desactivada</option>
          </select>
        </div>
        <Button type="submit" disabled={isSubmitting}>Guardar cambios</Button>
        <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
      </form>}
      <p aria-live="polite" className="text-status text-sm">{message}</p>
    </div>
  );
}
