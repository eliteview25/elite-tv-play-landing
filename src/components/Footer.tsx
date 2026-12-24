import Brand from "./Brand";
import { WHATSAPP_LINK } from "@/lib/site";
const Footer = () => (
  <footer className="site-footer">
    <div className="wrap">
      <div className="footer-top"><Brand /><nav aria-label="Rodapé"><a href="#conteudo">Conteúdo</a><a href="#dispositivos">Dispositivos</a><a href="#duvidas">Dúvidas</a><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta="rodape">Atendimento ↗</a></nav></div>
      <div className="footer-bottom"><div><p>© {new Date().getFullYear()} Elite TV Play.</p><a className="footer-email" href="mailto:suporte.elitetv2026@gmail.com">suporte.elitetv2026@gmail.com</a></div><p>Necessário internet e aparelho compatível. Imagens ilustrativas.<br />Consulte catálogo, disponibilidade, valores e condições antes de contratar.</p></div>
    </div>
  </footer>
);
export default Footer;
