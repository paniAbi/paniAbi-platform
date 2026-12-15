"use client";

import { useState } from "react";
import { deleteOptionList } from "@/app/admin/opciones/actions";
import { deleteOption } from "@/app/admin/opciones/option-actions";
import { Button } from "@/components/ui/button";

export function DeleteItem({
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
  const [confirming, setConfirming] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  async function confirmDelete() {
    setSaving(true);
    setMessage("");
    try {
      const result =
        kind === "lista"
          ? await deleteOptionList(id)
          : await deleteOption(listId ?? "", id);
      if (!result.success) {
        setMessage(result.message);
        return;
      }
      setConfirming(false);
      onDeleted(kind === "lista" ? "Lista borrada." : "Opción borrada.");
    } catch {
      setMessage("No se pudo borrar. Probá de nuevo.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className="max-w-full">
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-auto min-h-9 max-w-full text-left break-words whitespace-normal"
        onClick={() => {
          setMessage("");
          setConfirming(true);
        }}
      >
        Borrar {kind}
      </Button>
      {confirming && (
        <div
          role="group"
          aria-label={`Confirmar borrado de ${name}`}
          className="space-y-2"
        >
          {kind === "lista" ? (
            <p>
              Se borrarán definitivamente la lista y todas sus opciones: {name}.
            </p>
          ) : (
            <p>Se borrará definitivamente la opción {name}.</p>
          )}
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={saving}
            onClick={() => void confirmDelete()}
          >
            Confirmar borrado
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={saving}
            onClick={() => setConfirming(false)}
          >
            Cancelar borrado
          </Button>
        </div>
      )}
      <p aria-live="polite" className="text-status text-sm">
        {message}
      </p>
    </div>
  );
}
