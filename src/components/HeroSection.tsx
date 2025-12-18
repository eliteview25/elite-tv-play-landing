import { Button } from "@/components/ui/button";
import { MessageCircle, Play } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/message/YYXADUJ7LY5UP1";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
              <Play className="w-4 h-4" />
              Streaming Premium
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight animate-fade-up-delay-1">
            Streaming Premium com{" "}
            <span className="text-gradient">Milhares de Canais</span>,{" "}
            Filmes e Séries
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-up-delay-2">
            Assista Tudo em Alta Qualidade por um Preço que Cabe no Seu Bolso
          </p>

          <p className="text-lg text-muted-foreground/80 mb-10 max-w-2xl mx-auto animate-fade-up-delay-3">
            Tenha acesso a canais ao vivo, filmes, séries, esportes e conteúdos infantis em um único aplicativo. Compatível com Smart TV, TV Box, celular e computador.
          </p>

          <div className="animate-fade-up-delay-3">
            <Button
              variant="whatsappLarge"
              size="xl"
              className="group"
              asChild
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
                Assinar Agora pelo WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
