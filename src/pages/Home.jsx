import React from "react";
import AnnouncementBar from "../components/landing/AnnouncementBar";
import StickyHeader from "../components/landing/StickyHeader";
import HeroSection from "../components/landing/HeroSection";
import BenefitsSection from "../components/landing/BenefitsSection";
import ResultsSection from "../components/landing/ResultsSection";
import IngredientsSection from "../components/landing/IngredientsSection";
import HowToUseSection from "../components/landing/HowToUseSection";
import BrandStorySection from "../components/landing/BrandStorySection";
import ProductShowcase from "../components/landing/ProductShowcase";
import FinalCTASection from "../components/landing/FinalCTASection";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <StickyHeader />
      <HeroSection />
      <BenefitsSection />
      <ResultsSection />
      <IngredientsSection />
      <HowToUseSection />
      <BrandStorySection />
      <ProductShowcase />
      <FinalCTASection />
      <Footer />
    </div>
  );
}