import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PromoServicesSection from "@/components/PromoServicesSection";
import WhatsNewSection from "@/components/WhatsNewSection";
import ExploreByConcernSection from "@/components/ExploreByConcernSection";
import ReviewsSection from "@/components/ReviewsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import GallerySection from "@/components/GallerySection";
import BlogSection from "@/components/BlogSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PromoServicesSection />
        <WhatsNewSection />
        <ExploreByConcernSection />
        <WhyChooseSection />
        <HowItWorksSection />
        <GallerySection />
        <ReviewsSection />
        <BlogSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
