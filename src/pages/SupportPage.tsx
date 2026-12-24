import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Clipboard, HelpCircle, Laptop, Mail, MessageCircle, Search, ShieldCheck, Smartphone, Tv, TvMinimalPlay, Wifi } from "lucide-react";
import Brand from "@/components/Brand";
import { WHATSAPP_LINK } from "@/lib/site";
import "./support.css";

const SUPPORT_EMAIL = "suporte.elitetv2026@gmail.com";

const devices = [
  { name: "Smart TV", icon: Tv, hint: "Samsung, LG e outras", steps: ["Anote a marca, o modelo e a versão do sistema da TV.", "Confira se a TV está conectada à internet e atualizada.", "Consulte a loja oficial de aplicativos do aparelho para conferir a disponibilidade do aplicativo que você utiliza."] },
  { name: "Celular ou tablet", icon: Smartphone, hint: "Android e iOS", steps: ["Confira a versão do Android ou iOS e o espaço disponível.", "Atualize o aplicativo pela loja oficial do sistema.", "Teste a conexão por Wi-Fi e, se disponível, pelos dados móveis."] },
  { name: "TV Box", icon: TvMinimalPlay, hint: "Aparelhos homologados", steps: ["Identifique o modelo e confirme se o aparelho é homologado.", "Confira a conexão HDMI, a fonte de alimentação e a internet.", "Use apenas aplicativos e atualizações de fontes oficiais."] },
  { name: "Computador", icon: Laptop, hint: "Windows, macOS e navegador", steps: ["Confira a versão do sistema e do navegador.", "Atualize o navegador ou o aplicativo pela fonte oficial.", "Teste a conexão de internet e verifique se a saída de áudio correta está selecionada."] },
];

const topics = [
  { id: "internet", category: "Conexão", title: "Internet lenta ou travando", summary: "Verifique a qualidade da conexão antes de procurar atendimento.", steps: ["Abra outro serviço de internet autorizado no mesmo aparelho para comparar a conexão.", "Aproxime o aparelho do roteador ou utilize um cabo de rede se estiver disponível.", "Reinicie o roteador conforme as instruções do fabricante e aguarde a conexão voltar.", "Caso a falha continue, informe ao suporte o aparelho, o horário e o tipo de conexão."] },
  { id: "app", category: "Aplicativo", title: "O aplicativo não abre", summary: "Resolva falhas comuns de atualização e inicialização.", steps: ["Feche o aplicativo e reinicie o aparelho.", "Verifique se há atualizações disponíveis na loja oficial do dispositivo.", "Confira o espaço de armazenamento disponível.", "Se houver um erro, anote a mensagem exibida sem incluir dados pessoais ou senhas."] },
  { id: "imagem", category: "Dispositivos", title: "Sem imagem ou áudio", summary: "Confira as conexões e as configurações do aparelho.", steps: ["Confira o volume, a saída de som, os cabos e a entrada HDMI selecionada.", "Teste outro aplicativo oficial do aparelho para identificar se o problema é geral.", "Reinicie o aparelho e verifique as atualizações do fabricante.", "Se ainda precisar de ajuda, informe se a falha afeta imagem, som ou ambos."] },
  { id: "acesso", category: "Conta", title: "Dúvidas sobre meu cadastro", summary: "Saiba como pedir ajuda sem expor informações pessoais.", steps: ["Use o canal de atendimento que você já conhece.", "Informe apenas o necessário para localizar seu atendimento, após confirmar a identidade do canal.", "Nunca compartilhe senha, código de verificação ou dados completos do cartão.", "Aguarde as instruções do atendimento antes de realizar qualquer alteração."] },
  { id: "cobranca", category: "Conta", title: "Dúvidas sobre uma cobrança", summary: "Confirme informações somente pelos canais oficiais.", steps: ["Confira a identificação da cobrança no serviço de pagamento que você utilizou.", "Não efetue pagamentos por links desconhecidos ou recebidos de números não reconhecidos.", "Se precisar de esclarecimento, fale pelo canal de suporte e confirme a referência da cobrança.", "Não envie dados completos de cartão, senhas ou códigos de autenticação."] },
  { id: "erro", category: "Aplicativo", title: "Recebi uma mensagem de erro", summary: "Prepare um relato claro para agilizar a análise técnica.", steps: ["Anote o texto exato do erro exibido.", "Identifique o modelo do aparelho, o aplicativo e a versão do sistema.", "Confira se o erro acontece sempre ou apenas em determinada situação.", "Use o resumo de atendimento abaixo e inclua a mensagem somente se não contiver dados sensíveis."] },
];

const categories = ["Todos", "Conexão", "Aplicativo", "Dispositivos", "Conta"];
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const SupportPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [device, setDevice] = useState(0);
  const [topic, setTopic] = useState(topics[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [copyStatus, setCopyStatus] = useState("");
  const summaryRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    document.title = "Central de suporte | Elite TV Play";
  }, []);

  const filteredTopics = useMemo(() => {
    const search = normalize(query);
    return topics.filter(item => {
      const matchesCategory = category === "Todos" || category === item.category;
      const text = normalize([item.title, item.summary, item.category, ...item.steps].join(" "));
      return matchesCategory && (!search || search.split(/\s+/).every(word => text.includes(word)));
    });
  }, [query, category]);

  const selectedTopic = topics.find(item => item.id === topic) ?? topics[0];
  const selectedDevice = devices[device];
  const completed = selectedTopic.steps.filter((_, i) => done[selectedTopic.id + "-" + i]).length;
  const summary = [
    "Olá! Preciso de ajuda técnica.",
    "Aparelho: " + selectedDevice.name,
    "Assunto: " + selectedTopic.title,
    "Verificações realizadas: " + completed + " de " + selectedTopic.steps.length,
  ].join("\n");
  const selectTopic = (id: string) => { setTopic(id); setCopyStatus(""); };
  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Resumo copiado. Agora você pode colar na conversa com o atendimento.");
    } catch {
      summaryRef.current?.focus();
      summaryRef.current?.select();
      setCopyStatus("Selecione e copie o resumo manualmente.");
    }
  };

  return (
    <div className="support-shell">
      <a className="skip-link" href="#suporte-principal">Pular para o conteúdo</a>
      <header className="support-header">
        <div className="support-wrap support-header-inner">
          <Brand href="/" />
          <a href="/" className="support-back"><ArrowLeft size={17} aria-hidden="true" /> <span>Voltar ao site</span></a>
        </div>
      </header>
      <main id="suporte-principal" tabIndex={-1}>
        <section className="support-hero">
          <div className="support-wrap support-hero-content">
            <div className="support-hero-copy">
              <p className="support-eyebrow"><HelpCircle size={17} aria-hidden="true" /> CENTRAL DE SUPORTE</p>
              <h1>Como podemos<br className="support-desktop-break" /> ajudar você?</h1>
              <p>Encontre orientações para seu aparelho, resolva problemas comuns e fale com o atendimento quando precisar.</p>
              <div className="support-search">
                <Search size={21} aria-hidden="true" />
                <label htmlFor="busca-suporte" className="sr-only">Buscar uma solução</label>
                <input id="busca-suporte" type="search" value={query} placeholder="Ex.: internet, aplicativo, TV…" onChange={event => setQuery(event.target.value)} />
              </div>
              <a className="support-jump" href="#ajuda">Ver soluções <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <aside className="support-contact-card" aria-label="Canais de atendimento">
              <div className="support-icon support-icon-green"><MessageCircle size={25} aria-hidden="true" /></div>
              <div className="support-contact-copy"><h2>Fale com a equipe</h2><p>Se a orientação não resolver, entre em contato.</p></div>
              <a className="support-primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" /> WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a className="support-email" href={"mailto:" + SUPPORT_EMAIL}><Mail size={17} aria-hidden="true" /><span>{SUPPORT_EMAIL}</span></a>
            </aside>
          </div>
        </section>

        <section id="ajuda" className="support-section">
          <div className="support-wrap">
            <div className="support-section-heading"><div><h2>Encontre uma solução</h2><p>Escolha um assunto ou use a busca acima.</p></div></div>
            <div className="support-filters" role="group" aria-label="Filtrar assuntos">
              {categories.map(item => <button type="button" key={item} aria-pressed={category === item} className={category === item ? "support-filter selected" : "support-filter"} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <p className="support-results" aria-live="polite">{filteredTopics.length} {filteredTopics.length === 1 ? "orientação encontrada" : "orientações encontradas"}</p>
            {filteredTopics.length ? <div className="support-topic-grid">
              {filteredTopics.map(item => <details className="support-topic" key={item.id}>
                <summary><span className="support-topic-title"><span className="support-topic-category">{item.category}</span><strong>{item.title}</strong><span className="support-topic-summary">{item.summary}</span></span><ChevronDown size={21} aria-hidden="true" /></summary>
                <ol className="support-steps">{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
                <a href="#diagnostico" className="support-topic-link" onClick={() => selectTopic(item.id)}>Preparar diagnóstico <ArrowRight size={16} aria-hidden="true" /></a>
              </details>)}
            </div> : <div className="support-empty"><Search size={24} aria-hidden="true" /><p>Nenhuma orientação encontrada. Tente outra palavra ou selecione todos os assuntos.</p><button type="button" className="support-secondary" onClick={() => { setQuery(""); setCategory("Todos"); }}>Limpar filtros</button></div>}
          </div>
        </section>

        <section id="aparelhos" className="support-section support-device-section">
          <div className="support-wrap">
            <div className="support-section-heading"><div><h2>Seu aparelho</h2><p>Confira os primeiros passos de verificação, de acordo com o dispositivo.</p></div></div>
            <div className="support-device-grid" role="group" aria-label="Selecionar aparelho">
              {devices.map(({ name, hint, icon: Icon }, index) => <button type="button" key={name} className={device === index ? "support-device selected" : "support-device"} aria-pressed={device === index} aria-controls="device-guide" onClick={() => { setDevice(index); setCopyStatus(""); }}><Icon size={27} aria-hidden="true" /><strong>{name}</strong><span>{hint}</span>{device === index && <Check className="device-confirm" size={17} aria-hidden="true" />}</button>)}
            </div>
            <div id="device-guide" className="support-guide" aria-live="polite">
              <div><h3>Verificação: {selectedDevice.name}</h3><p>Estas orientações são gerais. A compatibilidade depende do modelo, sistema e aplicativo oficial utilizado.</p></div>
              <ol className="support-steps">{selectedDevice.steps.map(step => <li key={step}>{step}</li>)}</ol>
            </div>
          </div>
        </section>

        <section id="diagnostico" className="support-section">
          <div className="support-wrap">
            <div className="support-section-heading"><div><h2>Prepare seu atendimento</h2><p>Marque o que já verificou e copie o resumo para compartilhar com a equipe.</p></div></div>
            <div className="support-diagnostic">
              <div className="support-diagnostic-check">
                <label htmlFor="assunto-suporte">Assunto</label>
                <select id="assunto-suporte" value={selectedTopic.id} onChange={event => selectTopic(event.target.value)}>{topics.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
                <div className="support-progress-label"><span>Verificações</span><strong>{completed} de {selectedTopic.steps.length}</strong></div>
                <progress value={completed} max={selectedTopic.steps.length} aria-label="Progresso das verificações" />
                <div className="support-check-list">
                  {selectedTopic.steps.map((step, i) => { const id = selectedTopic.id + "-" + i; return <label className="support-check" key={id}><input type="checkbox" checked={Boolean(done[id])} onChange={event => { setDone(previous => ({ ...previous, [id]: event.target.checked })); setCopyStatus(""); }} /><span>{step}</span></label>; })}
                </div>
              </div>
              <div className="support-summary">
                <div className="support-icon"><Clipboard size={23} aria-hidden="true" /></div>
                <h3>Resumo para o suporte</h3>
                <label htmlFor="resumo-suporte" className="sr-only">Resumo de atendimento</label>
                <textarea id="resumo-suporte" ref={summaryRef} rows={5} readOnly value={summary} />
                <button type="button" className="support-secondary" onClick={copySummary}><Clipboard size={17} aria-hidden="true" /> Copiar resumo</button>
                <p className="support-copy-status" role="status">{copyStatus}</p>
                <a className="support-primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" /> Abrir WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
                <p>O site não envia o resumo automaticamente. Insira apenas informações necessárias ao atendimento.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="support-section support-notice-section">
          <div className="support-wrap support-notice-grid">
            <div className="support-notice"><div className="support-icon"><Wifi size={23} aria-hidden="true" /></div><div><h3>Informações de disponibilidade</h3><p>A central ainda não possui monitoramento em tempo real. Consulte a equipe para informações sobre instabilidades ou manutenções.</p></div></div>
            <div className="support-notice"><div className="support-icon"><ShieldCheck size={24} aria-hidden="true" /></div><div><h3>Proteja seus dados</h3><p>Nunca compartilhe senhas, códigos de segurança ou dados completos de pagamento. A busca e o checklist funcionam no navegador; não enviamos suas respostas a um servidor.</p></div></div>
          </div>
        </section>
        <section className="support-section support-privacy" id="privacidade">
          <div className="support-wrap"><h2>Sobre esta central e privacidade</h2><p>Esta central oferece guias gerais de suporte. Não consulta contas, pagamentos ou disponibilidade em tempo real. As escolhas da busca e do diagnóstico são processadas no navegador e não são enviadas a um servidor por este recurso. Ao abrir o WhatsApp ou o e-mail, você passa a usar serviços externos, que têm suas próprias condições e práticas de privacidade. A hospedagem pode tratar informações técnicas de acesso.</p><p>Para dúvidas sobre atendimento ou privacidade, entre em contato por <a href={"mailto:" + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>. Não envie credenciais ou informações financeiras sensíveis.</p></div>
        </section>
      </main>
      <footer className="support-footer"><div className="support-wrap"><Brand href="/" /><div><a href="/">Página inicial</a><a href="#privacidade">Privacidade</a><a href={"mailto:" + SUPPORT_EMAIL}>E-mail</a></div><p>© {new Date().getFullYear()} Elite TV Play.</p></div></footer>
      <aside className="support-mobile-contact" aria-label="Contato rápido de suporte"><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="support-primary"><MessageCircle size={20} aria-hidden="true" /> Falar com o suporte <ArrowUpRight size={19} aria-hidden="true" /></a></aside>
    </div>
  );
};
export default SupportPage;
