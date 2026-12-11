import { LightHeader } from "@/components/product/LightHeader";
import { ProductHeroSection } from "@/components/product/ProductHeroSection";
import {
  ProductDetailsSections,
  ProductFaqAndReferences,
} from "@/components/product/ProductDetailsSections";
import { TestimonialsSection } from "@/components/home/TreatmentsSection";
import { Footer } from "@/components/home/Footer";

export default function Bpc157ProductPage() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <LightHeader />
      <main className="flex-1">
        <ProductHeroSection />
        <ProductDetailsSections />
        <div className="pt-20 md:pt-32">
          <TestimonialsSection />
        </div>
        <ProductFaqAndReferences />
      </main>
      <Footer />
    </div>
  );
}
