import { ActionModalProvider } from "@/components/home/ActionModalContext";
import { Header } from "@/components/home/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustAndOverviewSection } from "@/components/home/TrustAndOverviewSection";
import {
  TreatmentsSection,
  TestimonialsSection,
} from "@/components/home/TreatmentsSection";
import {
  PackagesAndScoreSection,
  BiomarkersSection,
  LearnFaqAndFooter,
} from "@/components/home/LearnFaqAndFooter";

export default function HomePage() {
  return (
    <ActionModalProvider>
      <div className="min-h-screen w-full flex flex-col bg-white">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <TrustAndOverviewSection />
          <TreatmentsSection />
          <PackagesAndScoreSection />
          <BiomarkersSection />
          <TestimonialsSection />
          <LearnFaqAndFooter />
        </main>
      </div>
    </ActionModalProvider>
  );
}
