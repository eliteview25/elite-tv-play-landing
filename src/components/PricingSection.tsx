import { Button } from "@/components/ui/button";
import { MessageCircle, Check, Users, Star, Zap } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/message/RI377PYDACHYJ1";

const PricingSection = () => {
  return (
    <section id="planos" className="py-24 px-4 relative">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Planos <span className="text-gradient">Acessíveis</span> para Todos os Bolsos
          </h2>
          <p className="text-muted-foreground text-lg">
            Escolha o plano ideal para você e sua família
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Plano Básico */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/50 to-primary/50 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
            <div className="relative p-8 rounded-2xl bg-card border border-border/50 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Plano Básico</h3>
              </div>

              <div className="mb-6">
                <span className="text-sm text-muted-foreground">A partir de</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">R$ 30,00</span>
                  <span className="text-muted-foreground">/ mês</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>1 tela simultânea</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Acesso completo ao streaming</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Suporte via WhatsApp</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Sem fidelidade</span>
                </li>
              </ul>

              <Button variant="whatsapp" size="lg" className="w-full" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Assinar Agora
                </a>
              </Button>
            </div>
          </div>

          {/* Plano Família */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur opacity-50 group-hover:opacity-70 transition duration-500" />
            <div className="relative p-8 rounded-2xl bg-card border border-primary/30 h-full">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Mais Popular
                </span>
              </div>

              <div className="flex items-center gap-3 mb-6 mt-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Plano Família</h3>
              </div>

              <div className="mb-6">
                <span className="text-sm text-primary font-semibold">Desconto Especial!</span>
                <p className="text-muted-foreground text-sm mt-1">
                  Economize mais com telas extras
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>🔹 2 telas simultâneas – desconto especial</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>🔹 3 telas simultâneas – melhor custo-benefício</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Ideal para famílias</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>Suporte prioritário</span>
                </li>
              </ul>

              <Button variant="whatsapp" size="lg" className="w-full" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Quero Plano com Mais Telas
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
