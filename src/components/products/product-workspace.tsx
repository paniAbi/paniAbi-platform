"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CategoryForm } from "@/components/products/category-form";
import { CategoryEdit } from "@/components/products/category-edit";
import {
  CategoryList,
  type CategoryListItem,
} from "@/components/products/category-list";
import { ProductForm } from "@/components/products/product-form";
import {
  ProductList,
  type ProductListItem,
} from "@/components/products/product-list";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type CategoryWithProducts = CategoryListItem & {
  products: ProductListItem[];
};

type ProductWorkspaceProps = {
  categories: CategoryWithProducts[];
  uncategorizedProducts: ProductListItem[];
};

export function ProductWorkspace({
  categories,
  uncategorizedProducts,
}: ProductWorkspaceProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  );
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [moveNotice, setMoveNotice] = useState<{ categoryId: string | null; categoryName: string } | null>(null);
  const selectedCategory = categories.find(
    (category) => category.id === selectedCategoryId,
  );
  const categoryName = selectedCategory?.name ?? "Sin categoría";
  const products = selectedCategory?.products ?? uncategorizedProducts;

  function selectCategory(categoryId: string | null) {
    setMoveNotice(null);
    setSelectedCategoryId(categoryId);
    setIsAddingProduct(false);
  }

  return (
    <section className="grid gap-10 py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14 lg:py-14">
      <aside>
        <Card className="border-line shadow-card bg-white/80">
          <CardHeader className="border-line-soft border-b px-5 pb-4">
            <CardTitle className="font-display text-ink text-xl">
              Categorías
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 px-5 pt-5">
            <CategoryList
              categories={categories}
              selectedCategoryId={selectedCategoryId}
              onSelect={selectCategory}
            />
            <CategoryForm />
          </CardContent>
        </Card>
      </aside>

      <div>
        <div className="border-line mb-7 flex flex-wrap items-end justify-between gap-4 border-b pb-5">
          <div>
            <p className="text-highlight mb-2 text-xs font-semibold tracking-[0.16em] uppercase">
              Productos
            </p>
            <h1 className="font-display text-ink text-3xl sm:text-4xl">
              {categoryName}
            </h1>
            {selectedCategory && (
              <CategoryEdit
                key={selectedCategory.id}
                category={{
                  ...selectedCategory,
                  isActive: selectedCategory.isActive ?? true,
                }}
                availableProductCount={
                  selectedCategory.products.filter(
                    (product) => product.isActive,
                  ).length
                }
              />
            )}
          </div>
          <Button
            type="button"
            className="bg-brand hover:bg-brand-hover h-10 rounded-md text-white"
            onClick={() => setIsAddingProduct((isAdding) => !isAdding)}
          >
            <Plus aria-hidden="true" />
            Agregar producto
          </Button>
        </div>

        {isAddingProduct && (
          <Card className="border-line shadow-card mb-6 bg-white/80">
            <CardHeader className="border-line-soft border-b px-5 pb-4">
              <CardTitle className="font-display text-ink text-xl">
                Agregar producto a {categoryName}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pt-5">
              <ProductForm
                categoryId={selectedCategoryId}
                categoryName={categoryName}
                categoryIsActive={selectedCategory?.isActive ?? true}
              />
            </CardContent>
          </Card>
        )}

        {moveNotice && (
          <div role="status" className="border-line mb-4 flex flex-wrap items-center gap-3 rounded-md border p-4">
            <p>Producto guardado. Ahora está en {moveNotice.categoryName}.</p>
            <Button type="button" variant="outline" className="border-brand text-brand hover:bg-mist h-10 border-2 bg-white px-4" onClick={() => selectCategory(moveNotice.categoryId)}>
              Ir a {moveNotice.categoryName}
            </Button>
          </div>
        )}
        <ProductList
          products={products}
          categories={categories}
          currentCategoryId={selectedCategoryId}
          onProductMoved={(categoryId) => setMoveNotice({ categoryId, categoryName: categories.find((category) => category.id === categoryId)?.name ?? "Sin categoría" })}
        />
      </div>
    </section>
  );
}
