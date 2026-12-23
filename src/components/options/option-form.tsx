"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createOption } from "@/app/admin/opciones/option-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { optionSchema, type OptionValues } from "@/lib/option-list-schema";

export function OptionForm({
  listId,
  listName,
}: {
  listId: string;
  listName: string;
}) {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OptionValues>({
    resolver: zodResolver(optionSchema),
    defaultValues: { name: "" },
  });
  async function onSubmit(values: OptionValues) {
    setMessage("");
    try {
      const result = await createOption(listId, values);
      if (!result.success) {
        setMessage(result.message);
        return;
      }
      reset();
      setMessage("Opción agregada.");
    } catch {
      setMessage("No se pudo guardar la opción. Probá de nuevo.");
    }
  }
  const inputId = `option-name-${listId}`;
  return (
    <form
      onSubmit={handleSubmit(onSubmit, () => setMessage(""))}
      noValidate
      className="mt-3 space-y-2"
    >
      <Label htmlFor={inputId}>Nombre de la opción para {listName}</Label>
      <Input
        id={inputId}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? `${inputId}-error` : undefined}
        {...register("name")}
      />
      {errors.name && (
        <p id={`${inputId}-error`} className="text-destructive text-sm">
          {errors.name.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting}>
        Agregar opción a {listName}
      </Button>
      <p aria-live="polite" className="text-status text-sm">
        {message}
      </p>
    </form>
  );
}
