import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/message/YYXADUJ7LY5UP1";

const CTASection = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center p-8 md:p-16 rounded-3xl bg-gradient-to-br from-card via-card to-secondary border border-border/50 card-glow">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Entre Agora para o{" "}
            <span className="text-gradient">Elite TV Play</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Tenha entretenimento completo, qualidade e suporte rápido pagando pouco.
          </p>

          <Button
            variant="whatsappLarge"
            size="xl"
            className="group text-xl px-12"
            asChild
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-7 h-7" />
              Falar com Atendimento no WhatsApp
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
