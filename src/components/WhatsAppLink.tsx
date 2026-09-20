import type { ReactNode } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/site";

type Props = { children?: ReactNode; className?: string; location: string; icon?: boolean };

const WhatsAppLink = ({ children = "Conhecer no WhatsApp", className = "", location, icon = true }: Props) => (
  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-cta={location} className={`cta ${className}`}>
    {icon && <MessageCircle size={19} aria-hidden="true" />}
    <span>{children}</span>
    <ArrowUpRight className="cta-arrow" size={19} aria-hidden="true" />
  </a>
);
export default WhatsAppLink;
