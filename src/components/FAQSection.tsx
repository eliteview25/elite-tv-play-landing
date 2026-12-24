import { Plus } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const faqs = [
  { question: "Como conhecer os planos e valores?", answer: "Toque em um dos botões de WhatsApp e informe qual aparelho você usa e quantas telas precisa. A equipe explica os valores, as opções e as condições de contratação." },
  { question: "O que posso assistir no Elite TV Play?", answer: "Filmes, séries, canais ao vivo, esportes e conteúdo para a família. Consulte nosso atendimento para confirmar o catálogo e a disponibilidade dos conteúdos que você procura." },
  { question: "Funciona no meu aparelho?", answer: "Temos opções para Smart TVs, TV Box homologada e compatível, celulares, tablets e computadores. A compatibilidade depende do modelo e do sistema. Envie essas informações pelo WhatsApp antes de contratar." },
  { question: "Preciso de antena ou instalação?", answer: "O acesso é pela internet, sem antena ou parabólica. Você precisa de uma conexão estável e de um aparelho compatível. A equipe orienta a configuração; a qualidade depende também da sua conexão e do conteúdo disponível." },
  { question: "Posso usar mais de uma tela?", answer: "Há opções para mais de uma tela simultânea. Informe ao atendimento quantas pessoas vão assistir ao mesmo tempo para conhecer a opção adequada." },
  { question: "Tem fidelidade?", answer: "A assinatura é sem fidelidade. Confirme as condições de contratação e cancelamento com o atendimento antes de contratar." },
  { question: "E se eu precisar de ajuda para configurar?", answer: "Entre em contato pelo WhatsApp. Nossa equipe orienta o acesso e a configuração conforme o seu aparelho e a opção contratada." },
];
const FAQSection = () => (
  <section id="duvidas" className="section faq-section" aria-labelledby="faq-title">
    <div className="wrap faq-layout">
      <div className="faq-intro"><h2 id="faq-title">Perguntas frequentes</h2><p>Tire suas dúvidas antes de escolher a sua assinatura.</p><WhatsAppLink className="cta-outline" location="duvidas">Falar com o atendimento</WhatsAppLink></div>
      <div className="faq-list">{faqs.map(({ question, answer }) => <details key={question}><summary>{question}<Plus size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
    </div>
  </section>
);
export default FAQSection;
