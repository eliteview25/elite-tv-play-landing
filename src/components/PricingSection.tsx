import { MessageCircle, ListChecks, PlayCircle } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const steps = [
  { icon: MessageCircle, title: "Chame no WhatsApp", text: "Conte qual aparelho você utiliza e o que procura." },
  { icon: ListChecks, title: "Conheça os planos", text: "Confirme compatibilidade, disponibilidade, valores e condições com a equipe." },
  { icon: PlayCircle, title: "Comece a assistir", text: "Após contratar, receba as orientações de acesso e configuração." },
];
const PricingSection = () => (
  <section id="comece" className="section start-section" aria-labelledby="start-title">
    <div className="wrap">
      <div className="section-heading"><div><h2 id="start-title">Como começar</h2><p>Conheça as opções, escolha a que faz sentido para você e receba orientação.</p></div></div>
      <ol className="steps">{steps.map(({ icon: Icon, title, text }, i) => <li key={title}><div className="step-top"><div className="step-icon"><Icon size={26} aria-hidden="true" /></div><span>{String(i+1).padStart(2,"0")}</span></div><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <div className="start-action"><WhatsAppLink location="opcoes">Quero conhecer os planos</WhatsAppLink><p>Consulte as condições de contratação antes de decidir.</p></div>
    </div>
  </section>
);
export default PricingSection;
