import { PackageOpen } from "lucide-react";
import type { CategoryListItem } from "@/components/products/category-list";
import { ProductAvailability } from "@/components/products/product-availability";
import { ProductCategoryChange } from "@/components/products/product-category-change";
import { ProductEdit } from "@/components/products/product-edit";
import {
  PresentationList,
  type Presentation,
} from "@/components/products/presentation-list";
import { Card, CardContent } from "@/components/ui/card";
import { UnavailableMark } from "@/components/products/unavailable-mark";
import { formatPesos } from "@/lib/format-money";

export type ProductListItem = {
  id: string;
  name: string;
  priceCents: number;
  isActive: boolean;
  presentations?: Presentation[];
};

type ProductListProps = {
  products: ProductListItem[];
  categories?: CategoryListItem[];
  currentCategoryId?: string | null;
};

export function ProductList({
  products,
  categories,
  currentCategoryId,
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <Card className="border-dashed bg-white/70 shadow-none">
        <CardContent className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
          <span className="bg-mist text-brand mb-4 flex size-12 items-center justify-center rounded-full">
            <PackageOpen aria-hidden="true" size={21} />
          </span>
          <h2 className="font-display text-ink text-xl">
            Todavía no hay productos
          </h2>
          <p className="text-quiet mt-2 max-w-sm text-sm leading-6">
            Agregá el primer producto con el formulario. Va a aparecer acá para
            todo el equipo.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <ul aria-label="Productos" className="divide-line-row divide-y">
      {products.map((product) => (
        <li key={product.id}>
          <Card className="border-line-row rounded-none border-0 border-b bg-transparent py-0 shadow-none last:border-b-0">
            <CardContent className="flex min-h-20 items-center justify-between gap-4 px-3 py-4 sm:px-5">
              <div className="min-w-0">
                <h2
                  className={`font-medium break-words ${product.isActive ? "text-ink" : "text-quiet"}`}
                >
                  {product.name}
                </h2>
                {!product.isActive && <UnavailableMark />}
                {categories && currentCategoryId !== undefined && (
                  <>
                    <ProductAvailability
                      productId={product.id}
                      isActive={product.isActive}
                    />
                    <ProductCategoryChange
                      productId={product.id}
                      currentCategoryId={currentCategoryId}
                      categories={categories}
                    />
                    <ProductEdit product={product} />
                    <PresentationList
                      productId={product.id}
                      presentations={product.presentations ?? []}
                    />
                  </>
                )}
              </div>
              <p
                className={`shrink-0 font-medium tabular-nums ${product.isActive ? "text-ink" : "text-quiet"}`}
              >
                {formatPesos(product.priceCents)}
              </p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
