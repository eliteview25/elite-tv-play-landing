import { ArrowUpRight, Radio } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/site";

const categories = [
  { title: "Filmes e séries", subtitle: "Para quem gosta de cinema e de maratonar histórias.", image: "cinema-640.webp", className: "cinema-card" },
  { title: "Esportes ao vivo", subtitle: "Acompanhe a emoção das competições disponíveis.", image: "sports-720.webp", className: "sport-card" },
  { title: "Para toda a família", subtitle: "Conteúdos para diferentes gostos e momentos.", image: "family-720.webp", className: "family-card" },
];
const BenefitsSection = () => (
  <section id="conteudo" className="section content-section" aria-labelledby="content-title">
    <div className="wrap">
      <div className="section-heading">
        <div><h2 id="content-title">O que você gosta <span className="accent-text">de assistir?</span></h2><p>Escolha o tipo de entretenimento e consulte os conteúdos disponíveis.</p></div>
        <a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta="catalogo-cabecalho">Consultar catálogo <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="category-grid">
        {categories.map(({ title, subtitle, image, className }) => (
          <a className={"category-card "+className} key={title} href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta={"categoria-"+className}>
            <div className="category-image"><img src={"/images/"+image} width="720" height="480" alt="" loading="lazy" decoding="async" /></div>
            <div className="category-copy"><div><h3>{title}</h3><p>{subtitle}</p></div><span className="category-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span></div>
            <span className="sr-only">Consultar catálogo no WhatsApp.</span>
          </a>
        ))}
      </div>
      <div className="live-row"><span className="feature-icon"><Radio size={23} aria-hidden="true" /></span><div><strong>Também tem canais ao vivo</strong><p>Consulte a programação e as opções disponíveis para o seu aparelho.</p></div><a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta="catalogo">Conhecer opções <ArrowUpRight size={18} aria-hidden="true" /></a></div>
    </div>
  </section>
);
export default BenefitsSection;
