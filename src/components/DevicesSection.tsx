import { useState } from "react";
import { Laptop, Smartphone, Tv, TvMinimalPlay } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const devices = [
  { name: "Smart TV", icon: Tv, title: "Sua sala. Sua sessão.", text: "Conte a marca e o modelo da sua TV. A gente verifica a compatibilidade e orienta a configuração." },
  { name: "Celular", icon: Smartphone, title: "Seu entretenimento vai junto.", text: "Usa Android ou iPhone? Fale com a gente para conhecer as opções disponíveis para o seu celular." },
  { name: "TV Box", icon: TvMinimalPlay, title: "Mais possibilidades na sua TV.", text: "Informe o modelo da sua TV Box pelo WhatsApp e receba a orientação para começar." },
  { name: "Computador", icon: Laptop, title: "Seu intervalo merece um play.", text: "Consulte as formas de acesso para seu computador e escolha como aproveitar a experiência." },
];
const DevicesSection = () => {
  const [selected, setSelected] = useState(0);
  return (
    <section id="dispositivos" className="section devices-section" aria-labelledby="devices-title">
      <div className="wrap devices-layout">
        <div className="device-visual" aria-hidden="true">
          <div className="device-tv"><img src="/images/cinema-960.webp" width="960" height="640" alt="" loading="lazy" decoding="async" /><div className="screen-shade" /><span className="screen-brand">ELITE <small>TV PLAY</small></span><span className="screen-caption">Um mundo de histórias.<br />Na sua tela.</span></div>
          <div className="tv-stand" /><div className="device-phone"><img src="/images/family-720.webp" width="720" height="480" alt="" loading="lazy" decoding="async" /><span className="phone-camera" /><span className="phone-caption">Seu momento.<br /><b>Seu play.</b></span></div>
          <span className="device-note">Ilustração da experiência</span>
        </div>
        <div className="device-copy"><p className="eyebrow">NA TELA QUE COMBINA COM VOCÊ</p><h2 id="devices-title">Em casa.<br /><span className="text-soft">Ou onde você estiver.</span></h2><p>Escolha seu aparelho para saber como começar.</p>
          <div className="device-options" role="group" aria-label="Escolha seu aparelho">
            {devices.map(({ name, icon: Icon }, i) => <button key={name} type="button" className={selected === i ? "device-option is-selected" : "device-option"} aria-pressed={selected === i} aria-controls="device-description" onClick={() => setSelected(i)}><Icon size={24} aria-hidden="true" /><span>{name}</span></button>)}
          </div>
          <div id="device-description" className="device-description" aria-live="polite"><h3>{devices[selected].title}</h3><p>{devices[selected].text}</p></div>
          <WhatsAppLink className="cta-outline" location="dispositivos">Verificar meu aparelho</WhatsAppLink>
        </div>
      </div>
    </section>
  );
};
export default DevicesSection;
