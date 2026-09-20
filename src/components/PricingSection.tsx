import { ArrowRight } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const steps = [
  { number: "01", title: "Chame no WhatsApp", text: "Diga o que você gosta de assistir e qual aparelho usa." },
  { number: "02", title: "Conheça as opções", text: "Receba os detalhes e escolha a opção para você ou sua família." },
  { number: "03", title: "Prepare o seu play", text: "Receba as orientações de acesso e configuração do seu aparelho." },
];
const PricingSection = () => (
  <section id="comece" className="section start-section" aria-labelledby="start-title">
    <div className="wrap"><div className="section-heading"><div><p className="eyebrow">SIMPLES DESDE O PRIMEIRO CONTATO</p><h2 id="start-title">O próximo passo?<br /><span className="text-soft">Uma boa conversa.</span></h2></div><WhatsAppLink location="opcoes">Quero conhecer as opções</WhatsAppLink></div>
      <ol className="steps">{steps.map(({ number, title, text }, i) => <li key={number}><div className="step-top"><span>{number}</span>{i < 2 && <ArrowRight size={21} aria-hidden="true" />}</div><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </div>
  </section>
);
export default PricingSection;
