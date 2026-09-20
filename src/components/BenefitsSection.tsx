import { ArrowUpRight, Radio } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/site";
const categories = [
  { title: "Filmes & séries", subtitle: "Mais uma história. Só mais um episódio.", tag: "PARA SE ENVOLVER", image: "cinema-640.webp", className: "cinema-card" },
  { title: "Esportes ao vivo", subtitle: "A emoção de acompanhar cada lance.", tag: "PARA TORCER", image: "sports-720.webp", className: "sport-card" },
  { title: "Para toda a família", subtitle: "Diversão para os pequenos e os grandes.", tag: "PARA COMPARTILHAR", image: "family-720.webp", className: "family-card" },
];
const BenefitsSection = () => (
  <section id="conteudo" className="section content-section" aria-labelledby="content-title">
    <div className="wrap">
      <div className="section-heading">
        <div><p className="eyebrow">UM PLAY, MUITAS POSSIBILIDADES</p><h2 id="content-title">Qual é o seu<br /><span className="text-soft">clima de hoje?</span></h2></div>
        <p>Da maratona no sofá à torcida com os amigos.<br />Encontre o entretenimento que combina com você.</p>
      </div>
      <div className="category-grid">
        {categories.map(({ title, subtitle, tag, image, className }) => (
          <a className={`category-card ${className}`} key={title} href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta={`categoria-${className}`}>
            <img src={`/images/${image}`} width="720" height="480" alt="" loading="lazy" decoding="async" />
            <div className="category-shade" />
            <span className="category-tag">{tag}</span>
            <span className="category-copy"><strong>{title}</strong><span>{subtitle}</span></span>
            <span className="sr-only"> Consultar catálogo no WhatsApp.</span>
            <span className="category-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
      <div className="live-row"><div><Radio size={20} aria-hidden="true" /><span>E tem mais: <strong>canais ao vivo</strong> para acompanhar o seu dia.</span></div><a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta="catalogo">Consultar catálogo <ArrowUpRight size={17} aria-hidden="true" /></a></div>
    </div>
  </section>
);
export default BenefitsSection;
