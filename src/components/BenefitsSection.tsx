import { 
  Tv, 
  Film, 
  Trophy, 
  Baby, 
  MonitorPlay, 
  Smartphone, 
  MessageCircle,
  CheckCircle2
} from "lucide-react";

const benefits = [
  {
    icon: Tv,
    title: "Milhares de Canais",
    description: "Canais nacionais e internacionais ao vivo"
  },
  {
    icon: Film,
    title: "Filmes e Séries",
    description: "Conteúdo atualizado diariamente"
  },
  {
    icon: Trophy,
    title: "Esportes ao Vivo",
    description: "Futebol, campeonatos e lutas"
  },
  {
    icon: Baby,
    title: "Conteúdo Infantil",
    description: "Programação familiar e segura"
  },
  {
    icon: MonitorPlay,
    title: "Alta Qualidade",
    description: "HD, Full HD e 4K disponíveis"
  },
  {
    icon: Smartphone,
    title: "Multi-dispositivos",
    description: "Smart TV, Android, iOS, TV Box e PC"
  },
  {
    icon: MessageCircle,
    title: "Suporte Rápido",
    description: "Atendimento direto pelo WhatsApp"
  }
];

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Por que escolher o{" "}
            <span className="text-gradient">Elite TV Play</span>?
          </h2>
          <p className="text-muted-foreground text-lg">
            Tudo que você precisa em um único lugar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-300 card-glow hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
