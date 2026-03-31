import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";
import DeliveryAnimation from "@/components/DeliveryAnimation";
import FloatingElements from "@/components/FloatingElements";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import GiftPopups from "@/components/GiftPopups";
import ScrollAnimator from "@/components/ScrollAnimator";

const Index = () => (
  <div className="min-h-screen bg-background relative">
    <FloatingElements />
    <Header />
    <main className="relative z-10">
      <HeroSection />
      <ScrollAnimator variant="fadeUp"><CategoriesSection /></ScrollAnimator>
      <ScrollAnimator variant="slideUp"><ProductsSection /></ScrollAnimator>
      <DeliveryAnimation />
      <ScrollAnimator variant="fadeUp"><WhyChooseUs /></ScrollAnimator>
      <TestimonialsSection />
      <CTABanner />
    </main>
    <Footer />
    <WhatsAppFloat />
    <GiftPopups />
  </div>
);

export default Index;
