import Brand from "./Brand";
import { WHATSAPP_LINK } from "@/lib/site";
const Footer = () => (
  <footer className="site-footer"><div className="wrap"><div className="footer-top"><Brand /><div><a href="#conteudo">Explore</a><a href="#duvidas">Dúvidas</a><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta="rodape">Atendimento ↗</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Elite TV Play.</p><p>Necessário internet e aparelho compatível. Imagens ilustrativas.<br />Consulte catálogo, disponibilidade e condições no atendimento.</p></div></div></footer>
);
export default Footer;
