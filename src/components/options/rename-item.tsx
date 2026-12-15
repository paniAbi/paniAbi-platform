"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { renameOptionList } from "@/app/admin/opciones/actions";
import { renameOption } from "@/app/admin/opciones/option-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { optionListSchema, optionSchema, type OptionValues } from "@/lib/option-list-schema";

export function RenameItem({ id, name, kind, listId }: { id: string; name: string; kind: "lista" | "opción"; listId?: string }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<OptionValues>({
    resolver: zodResolver(kind === "lista" ? optionListSchema : optionSchema),
    defaultValues: { name },
  });
  async function onSubmit(values: OptionValues) {
    setMessage("");
    const result = kind === "lista" ? await renameOptionList(id, values) : await renameOption(listId ?? "", id, values);
    if (!result.success) { setMessage(result.message); return; }
    reset(values);
    setOpen(false);
    setMessage(kind === "lista" ? "Lista actualizada." : "Opción actualizada.");
  }
  const inputId = `rename-${kind === "lista" ? "list" : "option"}-${id}`;
  return <div className="inline-block">
    <Button type="button" variant="outline" size="sm" onClick={() => { reset({ name }); setMessage(""); setOpen(!open); }}>Editar {kind} {name}</Button>
    {open && <form className="mt-2 space-y-2" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Label htmlFor={inputId}>Editar nombre de la {kind} {name}</Label>
      <Input id={inputId} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${inputId}-error` : undefined} {...register("name")} />
      {errors.name && <p id={`${inputId}-error`} className="text-destructive text-sm">{errors.name.message}</p>}
      <Button type="submit" size="sm" disabled={isSubmitting}>Guardar nombre de {name}</Button>
      <Button type="button" size="sm" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
    </form>}
    <p aria-live="polite" className="text-status text-sm">{message}</p>
  </div>;
}
