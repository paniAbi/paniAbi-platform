"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPresentation } from "@/app/admin/productos/presentation-actions";
import { PresentationEdit } from "@/components/products/presentation-edit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  presentationSchema,
  type PresentationInput,
  type PresentationValues,
} from "@/lib/presentation-schema";

export type Presentation = {
  id: string;
  name: string;
  isActive: boolean;
  servings: number | null;
  units: number | null;
};

export function PresentationList({
  productId,
  presentations,
}: {
  productId: string;
  presentations: Presentation[];
}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PresentationInput, unknown, PresentationValues>({
    resolver: zodResolver(presentationSchema),
    defaultValues: { name: "", servings: "", units: "" },
  });
  const prefix = `presentation-${productId}`;
  async function submit(values: PresentationValues) {
    setMessage("");
    try {
      const result = await createPresentation(productId, {
        name: values.name,
        servings: values.servings === null ? "" : String(values.servings),
        units: values.units === null ? "" : String(values.units),
      });
      if (!result.success) {
        setMessage(result.message);
        return;
      }
      reset();
      setMessage("Presentación agregada.");
    } catch {
      setMessage("No se pudo guardar la presentación. Probá de nuevo.");
    }
  }
  return (
    <div className="mt-3 max-w-full">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button
          type="button"
          variant="outline"
          aria-expanded={open}
          data-presentations-toggle
          onClick={() => setOpen(!open)}
        >
          Tamaños y presentaciones
        </Button>
        <p className="text-subtle text-sm" aria-live="polite">
          {presentations.length === 0
            ? "Sin presentaciones"
            : `${presentations.length} ${presentations.length === 1 ? "presentación" : "presentaciones"}`}
        </p>
      </div>
      {open && (
        <section
          aria-label="Tamaños y presentaciones"
          className="border-line mt-3 space-y-4 rounded-md border p-4"
        >
          {presentations.length === 0 ? (
            <p>
              Este producto todavía no tiene presentaciones. Agregá la primera.
            </p>
          ) : (
            <ul className="space-y-3">
              {presentations.map((presentation) => (
                <li key={presentation.id} className="border-line border-b pb-3">
                  <p className="font-semibold break-words">
                    {presentation.name}
                  </p>
                  <p>
                    {presentation.isActive ? "Disponible" : "No disponible"}
                  </p>
                  {presentation.servings !== null && (
                    <p>
                      Porciones: {presentation.servings.toLocaleString("es-AR")}
                    </p>
                  )}
                  {presentation.units !== null && (
                    <p>Unidades: {presentation.units}</p>
                  )}
                  {editingId === presentation.id ? (
                    <PresentationEdit
                      productId={productId}
                      presentation={presentation}
                      availableCount={
                        presentations.filter((item) => item.isActive).length
                      }
                      onClose={() => setEditingId(null)}
                      onSaved={() => {
                        setEditingId(null);
                        setMessage("Presentación actualizada.");
                      }}
                    />
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-edit-presentation
                      aria-label={`Editar ${presentation.name}`}
                      onClick={() => {
                        setMessage("");
                        setEditingId(presentation.id);
                      }}
                    >
                      Editar
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          )}
          {!editingId && (
            <form
              className="space-y-3"
              noValidate
              onSubmit={handleSubmit(submit, () => setMessage(""))}
            >
              <div className="space-y-1">
                <Label htmlFor={`${prefix}-name`}>
                  Nombre de la presentación
                </Label>
                <Input
                  id={`${prefix}-name`}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? `${prefix}-name-error` : undefined
                  }
                  {...register("name")}
                />
                {errors.name && (
                  <p
                    id={`${prefix}-name-error`}
                    className="text-destructive text-sm"
                  >
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor={`${prefix}-servings`}>
                  Porciones (opcional)
                </Label>
                <Input
                  id={`${prefix}-servings`}
                  type="number"
                  step="any"
                  min="0"
                  aria-invalid={Boolean(errors.servings)}
                  aria-describedby={
                    errors.servings ? `${prefix}-servings-error` : undefined
                  }
                  {...register("servings")}
                />
                {errors.servings && (
                  <p
                    id={`${prefix}-servings-error`}
                    className="text-destructive text-sm"
                  >
                    {errors.servings.message}
                  </p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor={`${prefix}-units`}>Unidades (opcional)</Label>
                <Input
                  id={`${prefix}-units`}
                  type="number"
                  step="1"
                  min="0"
                  aria-invalid={Boolean(errors.units)}
                  aria-describedby={
                    errors.units ? `${prefix}-units-error` : undefined
                  }
                  {...register("units")}
                />
                {errors.units && (
                  <p
                    id={`${prefix}-units-error`}
                    className="text-destructive text-sm"
                  >
                    {errors.units.message}
                  </p>
                )}
              </div>
              <Button type="submit" disabled={isSubmitting}>
                Agregar presentación
              </Button>
            </form>
          )}
          <p aria-live="polite" className="text-status text-sm">
            {message}
          </p>
        </section>
      )}
    </div>
  );
}
