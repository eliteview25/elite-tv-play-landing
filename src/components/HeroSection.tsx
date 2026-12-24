import { ArrowRight, CheckCircle2, MessageCircle, Tv, Wifi } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";

const HeroSection = () => (
  <section id="inicio" className="hero" aria-labelledby="hero-title">
    <div className="wrap hero-grid">
      <div className="hero-content">
        <p className="hero-kicker"><span className="signal-dot" aria-hidden="true" /> Entretenimento pela internet</p>
        <h1 id="hero-title">Filmes, séries e TV ao vivo.<br /><em>Do seu jeito.</em></h1>
        <p className="hero-description">Aproveite o entretenimento no seu aparelho favorito, com opções para a sua rotina e atendimento direto pelo WhatsApp.</p>
        <div className="hero-actions">
          <WhatsAppLink location="hero">Consultar planos no WhatsApp</WhatsAppLink>
          <a className="secondary-link" href="#comece">Como contratar <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <p className="hero-note"><CheckCircle2 size={16} aria-hidden="true" /> Sem fidelidade. Consulte as condições de assinatura.</p>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <picture className="hero-art">
          <source media="(max-width: 640px)" srcSet="/images/cinema-640.webp 640w, /images/cinema-960.webp 960w" sizes="100vw" />
          <img src="/images/cinema-1536.webp" srcSet="/images/cinema-960.webp 960w, /images/cinema-1536.webp 1536w" sizes="(max-width: 900px) 100vw, 52vw" width="1536" height="1024" alt="" fetchPriority="high" />
        </picture>
        <div className="hero-visual-overlay" />
        <div className="hero-visual-copy"><span>ELITE TV PLAY</span><strong>O melhor momento<br />é o seu.</strong></div>
        <span className="hero-visual-caption">Imagem ilustrativa</span>
      </div>
    </div>
    <div className="wrap feature-strip" aria-label="Benefícios do serviço">
      <div><span className="feature-icon"><Tv size={21} aria-hidden="true" /></span><span><strong>Vários dispositivos</strong><small>Consulte a compatibilidade</small></span></div>
      <div><span className="feature-icon"><Wifi size={21} aria-hidden="true" /></span><span><strong>Acesso pela internet</strong><small>Sem antena ou parabólica</small></span></div>
      <div><span className="feature-icon"><MessageCircle size={21} aria-hidden="true" /></span><span><strong>Atendimento direto</strong><small>Orientação pelo WhatsApp</small></span></div>
    </div>
  </section>
);
export default HeroSection;
