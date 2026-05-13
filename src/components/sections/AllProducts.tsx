"use client";

import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

interface AllProductsProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function AllProducts({
  activeCategory,
  onCategoryChange,
}: AllProductsProps) {
  const filtered =
    activeCategory === "todos"
      ? products
      : products.filter((p) => p.categoryId === activeCategory);

  const allCategories = [
    { id: "todos", name: "Todos" },
    ...categories,
  ];

  return (
    <section id="produtos" className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            Nosso Catálogo
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Explore nossa coleção completa de flores e presentes
          </p>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {allCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card text-muted-foreground hover:bg-accent hover:text-foreground border border-border/50"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              Nenhum produto encontrado nesta categoria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
