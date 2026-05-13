"use client";

import {
  Flower2,
  Sun,
  Flower,
  Palette,
  Gift,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { categories } from "@/data/categories";

const iconMap: Record<string, LucideIcon> = {
  "flower-2": Flower2,
  sun: Sun,
  flower: Flower,
  palette: Palette,
  gift: Gift,
  heart: Heart,
};

interface CategoriesProps {
  onCategoryClick: (categoryId: string) => void;
}

export function Categories({ onCategoryClick }: CategoriesProps) {
  return (
    <section id="categorias" className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
            Nossas Categorias
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Encontre o presente perfeito para cada ocasião
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon] || Flower2;
            return (
              <Card
                key={category.id}
                className="group cursor-pointer border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                onClick={() => {
                  onCategoryClick(category.id);
                  document
                    .querySelector("#produtos")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-medium text-sm">{category.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 hidden sm:block">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
