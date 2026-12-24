# Elite TV Play — Cinematic V3

Landing page mobile first com foco em conversas pelo WhatsApp. Não exibe preços nem tabelas de planos. Projeto React + TypeScript + Vite.

## Atualizar a pasta que já está conectada ao GitHub

1. Extraia o ZIP em uma pasta separada.
2. Abra sua pasta original `elite-tv-play-landing` no VS Code.
3. Copie o **conteúdo** da pasta `elite-tv-play-landing` do ZIP para a pasta original e aceite substituir os arquivos. Preserve a pasta `.git` que já existe no computador. Não crie uma pasta `elite-tv-play-landing` dentro da outra.
4. No terminal da pasta original, confirme: `git status`.
5. Instale e confira a página:

```powershell
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Para encerrar, pressione `Ctrl+C`.

6. Gere a versão de produção; só prossiga se terminar com sucesso:

```powershell
npm run build
```

7. Revise e envie os arquivos:

```powershell
git status
git add .
git commit -m "Novo design mobile com foco no WhatsApp"
git push origin main
```

Se o terminal responder `not a git repository`, essa é a pasta extraída do ZIP. Abra a pasta original clonada do GitHub. O ZIP é um pacote de atualização e não transporta o histórico `.git`.

## Configuração

- WhatsApp e vídeo: `src/lib/site.ts`.
- WhatsApp atual: `https://wa.me/message/RI377PYDACHYJ1`.
- Vídeo original preservado: `bqwQQMQFuVM`.
- Aparência e responsividade: `src/index.css`.
- Texto das seções: `src/components/`.
- Construção: `npm run build`. Pasta publicada: `dist`.
- Prévia da construção: `npm run preview`.
- Revisão estática: `npm run lint`.

O vídeo carrega após um clique. A capa e o player usam o vídeo original do YouTube, com seus controles e opção de tela cheia. Há um link alternativo para abrir no YouTube.

A seleção de dispositivo muda a orientação exibida. Todos os contatos abrem o link comercial de WhatsApp, sem enviar mensagens automaticamente. Catálogo, compatibilidade e condições são confirmados no atendimento.

## Otimizações

- Imagens locais em WebP e tamanhos responsivos para a abertura.
- Imagens abaixo da abertura com carregamento adiado.
- Fonte local, sem conexão com Google Fonts durante o uso.
- Player YouTube fora do carregamento inicial.
- Sem vídeo automático, carrossel automático ou animações contínuas.
- Sem provedor de consultas, biblioteca de rotas ou notificações na construção da landing page.
- Botões de contato com pelo menos 52 px de altura.
- Barra fixa no celular com margem para a área segura do aparelho e espaço reservado no rodapé.
- Navegação por teclado, link de pular conteúdo, menu com Escape, perguntas em elementos nativos e preferência por movimento reduzido.

As dependências originais não utilizadas continuam no projeto para preservar os componentes auxiliares. Elas não são importadas pela página e não entram no bundle por esse motivo.

## Referências consultadas

- Apple TV Brasil: https://www.apple.com/br/apple-tv/
- Netflix Brasil: https://www.netflix.com/br/
- Google web.dev, carregamento de embeds: https://web.dev/articles/embed-best-practices
- Google web.dev, Core Web Vitals: https://web.dev/articles/vitals

Essas páginas orientaram a hierarquia, a apresentação por categorias e o tratamento do vídeo. A identidade e as imagens são originais; não há vínculo com esses serviços.

## Imagens

Artes originais criadas com a ferramenta integrada de geração de imagens: paisagem cinematográfica com montanhas e planeta ao pôr do sol; estádio e bola de futebol; aventura familiar com criatura fictícia em uma floresta. Prompts pediram luz cinematográfica, ausência de texto, marcas e personagens existentes. Os arquivos de produção estão em `public/images/`, comprimidos em WebP. São ilustrações de categorias, não títulos anunciados no catálogo.

## Fonte

Manrope, distribuída sob SIL Open Font License. Consulte `public/fonts/OFL.txt`.

## Validação desta entrega

- Construção de produção e verificação de TypeScript concluídas.
- Layout e interações verificados em navegador nas larguras de 320, 360, 390, 430, 768, 1024, 1440 e 1920 px, sem rolagem lateral.
- Conferidos: menu, perguntas, seleção de aparelhos, destinos do WhatsApp e ausência de preços.
- Nenhuma conexão externa durante a abertura da página; o player externo só é solicitado ao tocar para reproduzir.
- Verificação automática de acessibilidade com axe sem violações nas regras WCAG A/AA aplicadas. Isso não substitui uma avaliação humana completa.
- O endereço do vídeo e a abertura do player foram verificados. A reprodução pelo YouTube deve ser confirmada no endereço publicado.

O desempenho real depende da hospedagem, da conexão e do aparelho. Não foi atribuída uma pontuação de desempenho ao site publicado.

## Central de suporte

- A rota `/suporte` oferece busca de orientações por assunto, guias gerais por dispositivo, checklist e resumo de diagnóstico copiável.
- A rota usa uma regra de reescrita específica em `public/_redirects`; as demais rotas e a página inicial continuam como antes.
- O resumo e as seleções são processados apenas no navegador, sem formulários de envio ou armazenamento.
- Os canais de atendimento são o WhatsApp já configurado e o e-mail institucional fornecido.
- Não há monitoramento em tempo real, consulta de cadastro, pagamentos ou integração com TopGestor nesta versão. Uma futura integração requer API oficial, autenticação, documentação e credenciais apenas no servidor.
- A seção de privacidade explica o funcionamento técnico desta central; não substitui uma política jurídica completa da empresa.
