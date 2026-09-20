import { Play } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const CTASection = () => (
  <section className="closing-section" aria-labelledby="closing-title"><div className="wrap closing-inner"><span className="closing-play" aria-hidden="true"><Play size={38} fill="currentColor" /></span><p className="eyebrow">DÊ UM NOVO PLAY NA SUA ROTINA</p><h2 id="closing-title">O sofá já está pronto.<br /><span className="text-soft">Só falta você.</span></h2><p>Conheça as opções e encontre seu jeito de assistir.</p><WhatsAppLink location="encerramento">Vamos conversar no WhatsApp</WhatsAppLink><span className="closing-note">Tire suas dúvidas antes de escolher.</span></div></section>
);
export default CTASection;
