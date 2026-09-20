import HeroSection from "@/components/HeroSection";
import VideoSection from "@/components/VideoSection";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { WHATSAPP_LINK } from "@/lib/site";
import { MessageCircle } from "lucide-react";

const Index = () => (
  <div className="min-h-screen">
    <HeroSection />
    <VideoSection />
    <BenefitsSection />
    <PricingSection />
    <FAQSection />
    <CTASection />
    <Footer />
    <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp" className="fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-2xl shadow-green-500/30 transition-transform hover:scale-110 md:hidden"><MessageCircle className="h-6 w-6" /></a>
  </div>
);

export default Index;
