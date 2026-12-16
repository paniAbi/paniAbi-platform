"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updatePresentation } from "@/app/admin/productos/presentation-actions";
import type { Presentation } from "@/components/products/presentation-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  presentationEditSchema,
  type PresentationEditInput,
  type PresentationEditValues,
} from "@/lib/presentation-schema";

export function PresentationEdit({
  productId,
  presentation,
  availableCount,
  onClose,
  onSaved,
}: {
  productId: string;
  presentation: Presentation;
  availableCount: number;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [message, setMessage] = useState("");
  const [pendingValues, setPendingValues] =
    useState<PresentationEditValues | null>(null);
  const [saving, setSaving] = useState(false);
  const ref = useRef<HTMLFormElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<PresentationEditInput, unknown, PresentationEditValues>({
    resolver: zodResolver(presentationEditSchema),
    defaultValues: {
      name: presentation.name,
      servings:
        presentation.servings === null
          ? ""
          : String(presentation.servings).replace(".", ","),
      units: presentation.units === null ? "" : String(presentation.units),
      isActive: String(presentation.isActive) as "true" | "false",
    },
  });
  const prefix = `edit-presentation-${presentation.id}`;
  useEffect(() => {
    if (!isDirty) return;
    function beforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    function guard(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || ref.current?.contains(target)) return;
      if (
        !target.closest(
          'a, [data-leaves-product-edit], [data-edit-product], [data-edit-presentation], [data-presentations-toggle], ul[aria-label="Categorías"] button',
        )
      )
        return;
      if (!window.confirm("Tenés cambios sin guardar. ¿Querés descartarlos?")) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      onClose();
    }
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", guard, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", guard, true);
    };
  }, [isDirty, onClose]);
  async function save(values: PresentationEditValues, confirmedLast = false) {
    setMessage("");
    setSaving(true);
    try {
      const input = {
        name: values.name,
        servings: values.servings === null ? "" : String(values.servings),
        units: values.units === null ? "" : String(values.units),
        isActive: values.isActive ? ("true" as const) : ("false" as const),
      };
      const result = confirmedLast
        ? await updatePresentation(productId, presentation.id, input, true)
        : await updatePresentation(productId, presentation.id, input);
      if (!result.success) {
        if (result.requiresConfirmation) {
          setPendingValues(values);
          return;
        }
        setMessage(result.message);
        return;
      }
      onSaved();
    } catch {
      setMessage("No se pudo guardar la presentación. Probá de nuevo.");
    } finally {
      setSaving(false);
    }
  }
  async function submit(values: PresentationEditValues) {
    setMessage("");
    if (presentation.isActive && !values.isActive && availableCount === 1) {
      setPendingValues(values);
      return;
    }
    await save(values);
  }
  return (
    <form
      ref={ref}
      noValidate
      className="mt-3 space-y-3"
      onSubmit={handleSubmit(submit, () => setMessage(""))}
    >
      <fieldset
        disabled={Boolean(pendingValues) || saving}
        className="space-y-3"
      >
        <div className="space-y-1">
          <Label htmlFor={`${prefix}-name`}>Nombre de la presentación</Label>
          <Input
            id={`${prefix}-name`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${prefix}-name-error` : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id={`${prefix}-name-error`} className="text-destructive text-sm">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${prefix}-servings`}>Porciones (opcional)</Label>
          <Input
            id={`${prefix}-servings`}
            type="text"
            inputMode="decimal"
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
            type="text"
            inputMode="numeric"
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
        <div className="space-y-1">
          <Label htmlFor={`${prefix}-state`}>Disponibilidad</Label>
          <select
            id={`${prefix}-state`}
            className="border-line w-full rounded-md border p-2"
            {...register("isActive")}
          >
            <option value="true">Disponible</option>
            <option value="false">No disponible</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={isSubmitting}>
            Guardar cambios
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => {
              if (
                !isDirty ||
                window.confirm(
                  "Tenés cambios sin guardar. ¿Querés descartarlos?",
                )
              )
                onClose();
            }}
          >
            Cancelar edición
          </Button>
        </div>
      </fieldset>
      {pendingValues && (
        <div
          role="group"
          aria-label="Confirmar desactivación"
          className="space-y-3"
        >
          <p>
            Al desactivar la última presentación disponible, el producto se verá
            como no disponible en la página pública. Su disponibilidad propia no
            cambiará.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              disabled={saving}
              onClick={() => void save(pendingValues, true)}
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
        </div>
      )}
      <p aria-live="polite" className="text-status text-sm">
        {message}
      </p>
    </form>
  );
}
