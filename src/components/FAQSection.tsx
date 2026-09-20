import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "O que é o Elite TV Play?",
    answer: "É um serviço de streaming premium que oferece canais ao vivo, filmes, séries e esportes via internet."
  },
  {
    question: "Preciso de antena ou parabólica?",
    answer: "Não. Apenas internet estável é necessária para assistir todo o conteúdo."
  },
  {
    question: "Funciona em quais aparelhos?",
    answer: "Smart TVs, TV Box, celulares Android e iOS, computadores e tablets."
  },
  {
    question: "Posso assistir em mais de uma tela?",
    answer: "Sim. Temos planos com desconto para múltiplas telas simultâneas."
  },
  {
    question: "Existe fidelidade ou contrato?",
    answer: "Não. Você pode cancelar quando quiser, sem multas ou taxas adicionais."
  },
  {
    question: "Como faço para contratar?",
    answer: "Clique em qualquer botão do WhatsApp e fale com nosso atendimento. É rápido e fácil!"
  }
];

const FAQSection = () => {
  return (
    <section id="duvidas" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4" />
            Dúvidas Frequentes
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Perguntas <span className="text-gradient">Frequentes</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border/50 rounded-xl px-6 overflow-hidden"
            >
              <AccordionTrigger className="text-left font-semibold hover:text-accent transition-colors py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
