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
import {
  optionListSchema,
  type OptionListValues,
} from "@/lib/option-list-schema";

function ItemActions({
  id,
  name,
  kind,
  listId,
  onDeleted,
}: {
  id: string;
  name: string;
  kind: "lista" | "opción";
  listId?: string;
  onDeleted: (message: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-line max-w-full rounded-md border p-2">
      <Button
        type="button"
        variant="ghost"
        aria-expanded={open}
        aria-label={`Acciones de ${kind} ${name}`}
        onClick={() => setOpen(!open)}
      >
        {kind === "lista" ? "Acciones de lista" : "Acciones"}{" "}
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </Button>
      {open && (
        <div className="mt-3 space-y-4">
          <RenameItem
            id={id}
            name={name}
            kind={kind}
            listId={listId}
            onCancel={() => setOpen(false)}
          />
          <DeleteItem
            id={id}
            name={name}
            kind={kind}
            listId={listId}
            onDeleted={onDeleted}
          />
        </div>
      )}
    </div>
  );
}

export function OptionListWorkspace({
  lists,
}: {
  lists: {
    id: string;
    name: string;
    options?: { id: string; name: string }[];
  }[];
}) {
  const [open, setOpen] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [deletionMessage, setDeletionMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OptionListValues>({
    resolver: zodResolver(optionListSchema),
    defaultValues: { name: "" },
  });
  async function onSubmit(values: OptionListValues) {
    setMessage("");
    try {
      const result = await createOptionList(values);
      if (!result.success) {
        setMessage(result.message);
        return;
      }
      reset();
      setMessage("Lista creada.");
    } catch {
      setMessage("No se pudo guardar la lista. Probá de nuevo.");
    }
  }
  return (
    <div className="space-y-6">
      <p aria-live="polite" className="text-status text-sm">
        {deletionMessage}
      </p>
      {lists.length === 0 && (
        <p>
          Todavía no hay listas. Escribí un nombre y tocá “Crear lista” para
          agregar la primera.
        </p>
      )}
      <ul aria-label="Listas generales" className="space-y-5">
        {lists.map((list) => (
          <li
            key={list.id}
            className="border-line rounded-md border p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <Button
                type="button"
                variant="ghost"
                className="h-auto min-h-10 max-w-full justify-start text-left text-lg font-semibold break-words whitespace-normal"
                aria-expanded={open.includes(list.id)}
                onClick={() =>
                  setOpen((current) =>
                    current.includes(list.id)
                      ? current.filter((id) => id !== list.id)
                      : [...current, list.id],
                  )
                }
              >
                {list.name}
              </Button>
              <ItemActions
                id={list.id}
                name={list.name}
                kind="lista"
                onDeleted={setDeletionMessage}
              />
            </div>
            {open.includes(list.id) && (
              <div className="border-line mt-5 space-y-5 border-t pt-5">
                {(list.options?.length ?? 0) === 0 ? (
                  <p>
                    Esta lista todavía no tiene opciones. Agregá la primera con
                    el formulario.
                  </p>
                ) : (
                  <ul
                    aria-label={`Opciones de ${list.name}`}
                    className="space-y-4"
                  >
                    {list.options?.map((option) => (
                      <li
                        key={option.id}
                        className="border-line flex flex-wrap items-start justify-between gap-3 border-b pb-4"
                      >
                        <p className="py-2 font-medium break-words">
                          {option.name}
                        </p>
                        <ItemActions
                          id={option.id}
                          name={option.name}
                          kind="opción"
                          listId={list.id}
                          onDeleted={setDeletionMessage}
                        />
                      </li>
                    ))}
                  </ul>
                )}
                <OptionForm listId={list.id} listName={list.name} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <form
        onSubmit={handleSubmit(onSubmit, () => setMessage(""))}
        noValidate
        className="space-y-3"
      >
        <Label htmlFor="option-list-name">Nombre de la lista</Label>
        <Input
          id="option-list-name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "option-list-name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="option-list-name-error" className="text-destructive text-sm">
            {errors.name.message}
          </p>
        )}
        <Button type="submit" disabled={isSubmitting}>
          Crear lista
        </Button>
        <p aria-live="polite" className="text-status text-sm">
          {message}
        </p>
      </form>
    </div>
  );
}
