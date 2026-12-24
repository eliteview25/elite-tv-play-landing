import { Play } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const CTASection = () => (
  <section className="closing-section" aria-labelledby="closing-title">
    <div className="wrap closing-inner">
      <span className="closing-play" aria-hidden="true"><Play size={32} fill="currentColor" /></span>
      <h2 id="closing-title">Seu próximo play <span className="accent-text">começa aqui.</span></h2>
      <p>Diga qual aparelho você utiliza e conheça as opções da Elite TV Play diretamente com a nossa equipe.</p>
      <WhatsAppLink location="encerramento">Consultar planos no WhatsApp</WhatsAppLink>
    </div>
  </section>
);
export default CTASection;
