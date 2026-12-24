import { useState } from "react";
import { Laptop, Smartphone, Tv, TvMinimalPlay, CheckCircle2 } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";
const devices = [
  { name: "Smart TV", icon: Tv, title: "Assista na sua TV", text: "Informe a marca e o modelo da sua Smart TV para confirmar a compatibilidade e as opções de configuração." },
  { name: "Celular", icon: Smartphone, title: "Entretenimento no celular", text: "Usa Android ou iPhone? Consulte as opções disponíveis para o seu dispositivo." },
  { name: "TV Box", icon: TvMinimalPlay, title: "Conecte seu aparelho", text: "Informe o modelo da sua TV Box compatível e homologada para receber orientação sobre como começar." },
  { name: "Computador", icon: Laptop, title: "Também no computador", text: "Converse com o atendimento para verificar a forma de acesso disponível para o seu computador." },
];
const DevicesSection = () => {
  const [selected, setSelected] = useState(0);
  return (
    <section id="dispositivos" className="section devices-section" aria-labelledby="devices-title">
      <div className="wrap devices-layout">
        <div className="device-copy">
          <h2 id="devices-title">Na tela que combina <span className="accent-text">com você.</span></h2>
          <p>Escolha o seu aparelho e confirme a compatibilidade antes de contratar.</p>
          <div className="device-options" role="group" aria-label="Escolha seu aparelho">
            {devices.map(({ name, icon: Icon }, i) => <button key={name} type="button" className={selected === i ? "device-option is-selected" : "device-option"} aria-pressed={selected === i} aria-controls="device-description" onClick={() => setSelected(i)}><Icon size={24} aria-hidden="true" /><span>{name}</span>{selected === i && <CheckCircle2 size={14} className="device-check" aria-hidden="true" />}</button>)}
          </div>
          <div id="device-description" className="device-description" aria-live="polite"><h3>{devices[selected].title}</h3><p>{devices[selected].text}</p></div>
          <WhatsAppLink location="dispositivos">Verificar meu aparelho</WhatsAppLink>
        </div>
        <div className="device-visual" aria-hidden="true">
          <div className="device-tv"><img src="/images/cinema-960.webp" width="960" height="640" alt="" loading="lazy" decoding="async" /><div className="screen-shade" /><span className="screen-brand">ELITE <small>TV PLAY</small></span><span className="screen-caption">Sua sessão.<br />Sua tela.</span></div>
          <div className="tv-stand" /><div className="device-phone"><img src="/images/family-720.webp" width="720" height="480" alt="" loading="lazy" decoding="async" /><span className="phone-camera" /></div>
          <span className="device-note">Ilustração da experiência</span>
        </div>
      </div>
    </section>
  );
};
export default DevicesSection;
