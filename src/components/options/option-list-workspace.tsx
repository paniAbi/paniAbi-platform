"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createOptionList } from "@/app/admin/opciones/actions";
import { OptionForm } from "@/components/options/option-form";
import { RenameItem } from "@/components/options/rename-item";
import { DeleteItem } from "@/components/options/delete-item";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { optionListSchema, type OptionListValues } from "@/lib/option-list-schema";

export function OptionListWorkspace({ lists }: { lists: { id: string; name: string; options?: { id: string; name: string }[] }[] }) {
  const [open, setOpen] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<OptionListValues>({
    resolver: zodResolver(optionListSchema),
    defaultValues: { name: "" },
  });
  async function onSubmit(values: OptionListValues) {
    setMessage("");
    const result = await createOptionList(values);
    if (!result.success) { setMessage(result.message); return; }
    reset();
    setMessage("Lista creada.");
  }
  return <div className="space-y-6">
    {lists.length === 0 && <p>Todavía no hay listas. Escribí un nombre y tocá “Crear lista” para agregar la primera.</p>}
    <ul aria-label="Listas generales" className="space-y-3">
      {lists.map((list) => <li key={list.id} className="border-line rounded-md border p-4">
        <Button type="button" variant="ghost" aria-expanded={open.includes(list.id)} onClick={() => setOpen((current) => current.includes(list.id) ? current.filter((id) => id !== list.id) : [...current, list.id])}>{list.name}</Button>
        <RenameItem id={list.id} name={list.name} kind="lista" />
        <DeleteItem id={list.id} name={list.name} kind="lista" />
        {open.includes(list.id) && <div>
          {(list.options?.length ?? 0) === 0
            ? <p>Esta lista todavía no tiene opciones. Agregá la primera con el formulario.</p>
            : <ul aria-label={`Opciones de ${list.name}`}>{list.options?.map((option) => <li key={option.id}><span>{option.name}</span> <RenameItem id={option.id} name={option.name} kind="opción" listId={list.id} /> <DeleteItem id={option.id} name={option.name} kind="opción" listId={list.id} /></li>)}</ul>}
          <OptionForm listId={list.id} listName={list.name} />
        </div>}
      </li>)}
    </ul>
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
      <Label htmlFor="option-list-name">Nombre de la lista</Label>
      <Input id="option-list-name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "option-list-name-error" : undefined} {...register("name")} />
      {errors.name && <p id="option-list-name-error" className="text-destructive text-sm">{errors.name.message}</p>}
      <Button type="submit" disabled={isSubmitting}>Crear lista</Button>
      <p aria-live="polite" className="text-status text-sm">{message}</p>
    </form>
  </div>;
}
