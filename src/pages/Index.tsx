import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import VideoSection from "@/components/VideoSection";
import BenefitsSection from "@/components/BenefitsSection";
import DevicesSection from "@/components/DevicesSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppLink from "@/components/WhatsAppLink";
const Index = () => (
  <>
    <a className="skip-link" href="#principal">Pular para o conteúdo</a>
    <SiteHeader />
    <main id="principal" tabIndex={-1}>
      <HeroSection />
      <BenefitsSection />
      <DevicesSection />
      <PricingSection />
      <VideoSection />
      <FAQSection />
      <CTASection />
    </main>
    <Footer />
    <aside className="mobile-cta" aria-label="Contato rápido"><WhatsAppLink location="barra-celular">Consultar planos no WhatsApp</WhatsAppLink></aside>
  </>
);
export default Index;
