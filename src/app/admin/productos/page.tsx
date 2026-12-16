import { Package2 } from "lucide-react";
import { LogoutButton } from "@/components/admin/logout-button";
import { ProductWorkspace } from "@/components/products/product-workspace";
import { requireUser } from "@/lib/auth/session";
import { sortCategoriesByName } from "@/lib/category-order";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Unavailable products stay in Abril's list, marked, so she can switch them
// back on.
const listedProduct = {
  orderBy: { name: "asc" },
  select: {
    id: true,
    name: true,
    priceCents: true,
    isActive: true,
    presentations: {
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        isActive: true,
        servings: true,
        units: true,
      },
    },
  },
} as const;

export default async function ProductsPage() {
  await requireUser();

  const [categories, uncategorizedProducts] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        isActive: true,
        products: listedProduct,
      },
    }),
    prisma.product.findMany({
      where: { categoryId: null },
      ...listedProduct,
    }),
  ]);

  const sortedCategories = sortCategoriesByName(categories);

  return (
    <main className="min-h-screen px-4 pb-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="border-line flex h-16 items-center justify-between border-b">
          <a
            href="/admin/productos"
            className="text-ink flex items-center gap-2.5"
          >
            <span className="bg-brand flex size-8 items-center justify-center rounded-md text-white">
              <Package2 aria-hidden="true" size={17} />
            </span>
            <span className="font-display text-lg">paniAbi</span>
            <span className="border-line-divider text-tagline ml-1 hidden border-l pl-3 text-xs sm:block">
              Gestión de la panadería
            </span>
          </a>
          <div className="flex items-center gap-3">
            <a className="text-brand text-sm underline" href="/admin/opciones">
              Listas generales de opciones
            </a>
            <span className="text-label text-xs font-medium tracking-[0.12em] uppercase">
              Inventario
            </span>
            <LogoutButton />
          </div>
        </header>

        <ProductWorkspace
          categories={sortedCategories}
          uncategorizedProducts={uncategorizedProducts}
        />
        <footer className="border-line text-faint border-t py-5 text-xs">
          Plataforma paniAbi <span className="text-fainter px-1.5">/</span>{" "}
          Catálogo de productos
        </footer>
      </div>
    </main>
  );
}
