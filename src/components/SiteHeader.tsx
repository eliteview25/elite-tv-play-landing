import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import WhatsAppLink from "./WhatsAppLink";

const links = [
  { href: "#conteudo", label: "O que assistir" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#dispositivos", label: "Dispositivos" },
  { href: "#duvidas", label: "Dúvidas" },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => { document.removeEventListener("keydown", onKeyDown); document.removeEventListener("pointerdown", onPointerDown); };
  }, [open]);
  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Menu principal">
          {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <WhatsAppLink className="cta-small cta-outline header-contact" location="cabecalho" icon={false}>Fale com a gente</WhatsAppLink>
        <button ref={menuButton} className="menu-toggle" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label="Menu para celular" hidden={!open}>
        {links.map(({ href, label }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <WhatsAppLink location="menu-celular">Conversar no WhatsApp</WhatsAppLink>
      </nav>
    </header>
  );
};
export default SiteHeader;
