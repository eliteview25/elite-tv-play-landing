import { Play, MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/message/YYXADUJ7LY5UP1";

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border/30">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Play className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold">Elite TV Play</span>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Atendimento via WhatsApp
          </a>
        </div>

        <div className="mt-8 pt-8 border-t border-border/30 text-center">
          <p className="text-sm text-muted-foreground">
            Serviço de streaming por assinatura. Necessário conexão com internet.
          </p>
          <p className="text-sm text-muted-foreground/60 mt-2">
            © {new Date().getFullYear()} Elite TV Play. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
