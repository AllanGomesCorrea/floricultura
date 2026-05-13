"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { AllProducts } from "@/components/sections/AllProducts";
import { About } from "@/components/sections/About";
import { Delivery } from "@/components/sections/Delivery";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("todos");

  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedProducts />
        <Categories onCategoryClick={setActiveCategory} />
        <AllProducts
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <About />
        <Delivery />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
