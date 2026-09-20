import { ArrowDown, Check, Play } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";

const HeroSection = () => (
  <section id="inicio" className="hero" aria-labelledby="hero-title">
    <picture className="hero-art">
      <source media="(max-width: 600px)" srcSet="/images/cinema-640.webp 640w, /images/cinema-960.webp 960w" sizes="100vw" />
      <img src="/images/cinema-1536.webp" srcSet="/images/cinema-960.webp 960w, /images/cinema-1536.webp 1536w" sizes="100vw" width="1536" height="1024" alt="" fetchPriority="high" />
    </picture>
    <div className="hero-shade" aria-hidden="true" />
    <div className="wrap hero-content">
      <p className="eyebrow"><span className="tiny-line" /> SEU MOMENTO. SEU PLAY.</p>
      <h1 id="hero-title">Dê play no seu<br />próximo <em>favorito.</em></h1>
      <p className="hero-description">Filmes, séries, esportes e canais ao vivo.<br className="desktop-break" /> Entretenimento para todos os seus momentos.</p>
      <div className="hero-actions">
        <WhatsAppLink location="hero" />
        <a className="video-link" href="#como-funciona"><span><Play size={14} fill="currentColor" aria-hidden="true" /></span>Veja como funciona</a>
      </div>
      <div className="hero-reassurance"><span><Check size={15} aria-hidden="true" /> Sem fidelidade</span><span><Check size={15} aria-hidden="true" /> Suporte pelo WhatsApp</span></div>
    </div>
    <div className="wrap hero-bottom"><a href="#conteudo">Explore a experiência <ArrowDown size={16} aria-hidden="true" /></a><span>Imagens ilustrativas</span></div>
  </section>
);
export default HeroSection;
