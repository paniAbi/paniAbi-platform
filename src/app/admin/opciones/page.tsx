import { OptionListWorkspace } from "@/components/options/option-list-workspace";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "Listas de opciones | paniAbi" };

export default async function OptionListsPage() {
  await requireUser();
  const lists = await prisma.optionList.findMany({
    select: {
      id: true,
      name: true,
      options: { select: { id: true, name: true } },
    },
  });
  lists.sort((a, b) =>
    a.name.localeCompare(b.name, "es", { sensitivity: "base" }),
  );
  for (const list of lists)
    list.options.sort((a, b) =>
      a.name.localeCompare(b.name, "es", { sensitivity: "base" }),
    );
  return (
    <main className="mx-auto min-h-screen max-w-2xl space-y-6 px-4 py-10">
      <a className="text-brand underline" href="/admin/productos">
        Volver a productos
      </a>
      <h1 className="font-display text-ink text-3xl">
        Listas generales de opciones
      </h1>
      <OptionListWorkspace lists={lists} />
    </main>
  );
}
