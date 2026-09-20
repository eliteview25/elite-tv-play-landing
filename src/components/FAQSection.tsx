import { Plus } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/site";
const faqs = [
  { question: "O que posso assistir no Elite TV Play?", answer: "Filmes, séries, canais ao vivo, esportes e conteúdo para a família. Consulte nosso atendimento para conhecer o catálogo e a disponibilidade dos conteúdos que você procura." },
  { question: "Como conhecer as opções de assinatura?", answer: "É só tocar em um dos botões do WhatsApp. Conte qual aparelho você usa e quantas telas precisa. Nosso atendimento explica as opções e as condições de contratação." },
  { question: "Funciona no meu aparelho?", answer: "Temos opções para Smart TVs, TV Box, celulares, tablets e computadores. A compatibilidade depende do modelo e do sistema. Envie essas informações no WhatsApp para confirmar antes de contratar." },
  { question: "Preciso de antena ou instalação?", answer: "O acesso é pela internet, sem antena ou parabólica. Você precisa de uma conexão estável e de um aparelho compatível. A equipe orienta a configuração; a qualidade também depende da sua conexão e do conteúdo disponível." },
  { question: "Posso usar mais de uma tela?", answer: "Sim, há opções para mais de uma tela simultânea. Informe ao atendimento quantas pessoas vão assistir ao mesmo tempo para conhecer a opção adequada." },
  { question: "Tem fidelidade? E se eu precisar de ajuda?", answer: "A assinatura é sem fidelidade. Confirme as condições de contratação e cancelamento com o atendimento. Se precisar de ajuda para acessar ou configurar, nosso suporte está disponível pelo WhatsApp." },
];
const FAQSection = () => (
  <section id="duvidas" className="section faq-section" aria-labelledby="faq-title"><div className="wrap faq-layout">
    <div><p className="eyebrow">PODE PERGUNTAR</p><h2 id="faq-title">Ficou com<br /><span className="text-soft">alguma dúvida?</span></h2><p>Seu próximo play começa com tudo esclarecido.</p><a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta="duvidas">Falar com o atendimento <span aria-hidden="true">↗</span></a></div>
    <div className="faq-list">{faqs.map(({ question, answer }) => <details key={question}><summary>{question}<Plus size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
  </div></section>
);
export default FAQSection;
