import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PracticeSection from "@/components/PracticeSection";
import ServicesSection from "@/components/ServicesSection";
import DoctorSection from "@/components/DoctorSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import GalleryPreviewSection from "@/components/GalleryPreviewSection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="bg-[hsl(40,20%,98%)]">
      <Header />
      <HeroSection />
      <PracticeSection />
      <ServicesSection />
      <DoctorSection />
      <TestimonialsSection />
      <VideoTestimonialsSection />
      <GalleryPreviewSection />
      <BlogSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
