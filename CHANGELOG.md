# Changelog do modelo

## Galeria refeita em pixel art 16-bit (genérico)

- As 8 ilustrações da galeria (visão geral, telefone da ordem, vida
  da ordem, fila de aprovação, caixa de entregas, TVs de
  monitoramento, pausa pro café e noite com luar) e o desenho de
  exemplo foram **redesenhados em pixel art 16-bit estilo RPG**, no
  mesmo estilo de arte do escritório: personagens pocket originais,
  grade de 192×120 pixels, SVG editável com bordas nítidas
  (`crispEdges`) e animações CSS respeitando `prefers-reduced-motion`.
- Mesmos nomes de arquivo: a galeria do README e o catálogo em
  `assets/README.md` continuam valendo, só com a descrição do estilo
  atualizada. Arte 100% original (sem sprites de jogos existentes),
  só personagens, números e textos fictícios, nenhum dado pessoal.

## v1.1-beta — Elevador com ascensorista e mecânica de novo andar (genérico)

- **Elevador na parede lateral, silhueta mínima**: vista de cima, só o
  vão escuro embutido, a fresta dourada de luz na borda da porta, a
  luzinha do painel de andares e o andar atual projetado como luz no
  chão na frente (ex.: "T" de térreo), seguindo o modelo das janelas.
- **NPC ascensorista** de plantão na frente do elevador: mesma
  aparência de um agente, vestido de ascensorista, mas não é agente —
  não recebe ordens nem gasta plano. Nome definido na instalação
  (exemplo fictício no modelo). Clicar nele ou na silhueta abre o
  **menu de andares**.
- **Mecânica de novo andar**: o menu lista os andares existentes
  (térreo como atual) e "Criar novo andar"; o dono descreve o foco e
  o pedido cai na **fila de aprovação** — nada é construído antes de
  aprovado. Aprovado, o layout nasce do tema descrito, em etapas.
- **Regras dos andares**: chefe fica no térreo e cada andar novo ganha
  representante robótico dele (totem com monitor); perguntar o andar
  antes de criar agente novo; pet do térreo não usa elevador e cada
  andar tem pet pequeno próprio; TVs ficam no andar principal (andar
  novo só com TV se fizer sentido); manutenção por andar; uma só fila
  de aprovação/balcão com etiqueta do andar de origem.
- Especificação completa em `docs/elevator-and-floors.md`, registrada
  também em `docs/layout.md`, `docs/README.md`,
  `template/office-spec.md`, README (seção Versões) e
  `config/office.example.json` (bloco `elevator`, versão `1.1-beta`).
- Quem instala pela v1.1-beta já nasce com o elevador (térreo como
  único andar); quem está na v1.0 adota por lista de diferenças
  aprovada. Só dados fictícios, nenhum dado pessoal.

## v1.0 — Versão estável marcada (genérico)

- O estado do modelo até aqui (escritório de um andar: salas, TVs de
  monitoramento, balcão/chat de ordens, fila por agente com vigia,
  caixa de entregas que abre/baixa de verdade, fila de atenção,
  plaquinha de ação atual, iluminação noturna com luar, galeria de
  ilustrações, prints anonimizados e barra do topo com versão no
  canto esquerdo e relógio no direito) fica marcado como **v1.0**, a
  versão estável de referência, nas tags/releases do repositório.

## Barra do topo: versão, relógio e botão das TVs (genérico)

- **Versão no canto superior esquerdo** do frame do escritório e
  **relógio no canto superior direito** (antes o relógio era descrito
  como centralizado na barra superior).
- **Frase "TVs atualizadas" removida** da barra do topo: sem texto de
  status de atualização.
- **Botão Atualizar TVs com animação de carregamento** enquanto a
  atualização roda, voltando ao normal ao terminar, sem piscar a cena.
- Registrado em `docs/layout.md`, `docs/monitoring-tvs.md`,
  `template/office-spec.md`, README e `config/office.example.json`
  (flags da interface). Só especificação genérica, nenhum dado real.

## Prints reais anonimizados do escritório funcionando

- **4 capturas de tela reais em `assets/screenshots/`**, liberadas
  pelo dono como referência visual do escritório em funcionamento:
  visão geral, mesas e cozinha, bate-papo na cozinha e selo de
  versão conferido.
- **Anonimização antes de publicar**: nomes dos agentes removidos de
  todas as plaquinhas; no print geral, números reais das TVs de
  monitoramento e data/hora do topo também cobertos.
- PNG embutido em base64 dentro de SVG (texto UTF-8), com título e
  descrição acessíveis; galeria do README ganhou a seção "Prints
  reais do escritório funcionando (anonimizados)" e o catálogo de
  `assets/README.md` registra cada print e a regra de anonimização.

## Galeria de ilustrações: eventos, animações e fluxo (genérico)

- **8 ilustrações SVG originais novas em `assets/`**: visão geral do
  escritório, telefone da ordem sendo repassada ao especialista, fluxo
  de vida de uma ordem (com barra por etapa real), fila de aprovação,
  caixa de entregas, TVs de monitoramento (números fictícios), pausa
  para o café animada e noite com luar animado.
- **README com galeria** "Veja o escritório em ação": imagem de
  abertura e tabela explicando cada evento/animação, deixando a
  apresentação mais explicativa para quem chega de fora.
- **`assets/README.md` virou catálogo**: lista cada ilustração, o que
  ela mostra e as regras para adicionar novas.
- Privacidade mantida: são desenhos genéricos, **não capturas de tela
  de instalação real** — nenhum nome, número, rotina ou dado real de
  nenhuma instalação aparece nas imagens.

## Licença MIT para publicação (genérico)

- **`LICENSE.md`**: o rascunho "todos os direitos reservados" foi
  substituído pelo texto da **licença MIT**, por escolha do dono do
  repositório após a revisão final de privacidade. A seção de licença
  do README foi atualizada para acompanhar.
- Nenhuma regra do escritório mudou e nenhum dado real entrou: o
  modelo continua genérico e fictício, com módulos opcionais
  desligados e nomes de monitoramento sorteados a cada instalação.

## Organização para publicação: README explicativo, índice e contribuição (genérico)

- **README reorganizado** para quem chega de fora: sumário, "para quem
  é (e o que este modelo não é)", mapa completo do repositório, índice
  da documentação, perguntas frequentes e links clicáveis para cada
  documento. O texto pronto de instalação e o fluxo em 8 passos
  continuam iguais.
- **Novo `docs/README.md`**: índice da documentação agrupado por
  assunto (começar, trabalhar no escritório, equipe e ambiente,
  privacidade e segurança, papéis do modelo).
- **Novo `CONTRIBUTING.md` e modelos de issue**
  (`.github/ISSUE_TEMPLATE/`): como sugerir melhoria sem vazar dado
  pessoal, com `node scripts/privacy-check.js` obrigatório.
- Nenhuma regra do escritório mudou: módulos opcionais desligados,
  nomes de monitoramento sorteados, fila de aprovação e cartão oficial
  para ação sensível continuam como estavam.
- Publicação continua dependendo de aprovação separada do dono, após
  revisão final de privacidade e confirmação da licença
  (`LICENSE.md`).

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Novo fluxo de instalação: descoberta pelo repositório, inventário e plano aprovado (genérico)

- **Ponto de partida**: a instalação começa quando o usuário pede ao
  **seu próprio MUSE** para procurar/ver o repositório do modelo e
  começar o processo a partir dele. O README traz **texto pronto para
  copiar e colar** pedindo para o MUSE ler o modelo e apresentar o
  plano de instalação antes de criar qualquer coisa. O repositório é
  referência; **quem manda é o usuário** daquele MUSE — conflito entre
  modelo e pedido do usuário se resolve a favor do usuário, com aviso.
- **Fluxo em 8 passos** (`docs/installation.md`): 0) descoberta pelo
  repositório, sem criar nada; 1) **inventário** do que já existe na
  conta (nome do assistente, conversas, rotinas, monitoramentos,
  skills), sem duplicar nem sobrescrever; 2) **plano de instalação
  aprovado antes de construir** — o que cria, reaproveita, fica
  desligado e consumo estimado; 3) **perguntas mínimas com padrão
  inteligente**, só o que não dá para descobrir, mantendo o **sorteio**
  dos nomes dos monitores; 4) **instalação em etapas com estado
  gravado e retomada sem duplicar** — núcleo, conversa + telefones +
  fila, caixa de entregas + atenção + plaquinha, TVs nas fontes reais,
  rotinas e vigia só aprovados; 5) **teste de aceitação por etapa**,
  incluindo arquivo na caixa de entregas aberto/baixado no PC e no
  celular; 6) **entrega** com versão registrada em manifesto, rotinas
  ativas, consumo estimado e como desligar módulos; 7) **atualizações
  futuras por lista de diferenças**, só com aprovação, preservando
  nomes, equipe e dados.
- Arquivos atualizados: `README.md`, `docs/installation.md`,
  `template/setup-questions.md` (perguntas com padrão inteligente e
  reaproveitamento do inventário) e `template/office-spec.md` (fluxo
  como parte obrigatória da especificação).

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Fila de atenção, ação atual na mesa e caixa que abre/baixa de verdade (genérico)

- **Fila de atenção ⚠️** (`docs/attention-queue.md`): botão no mesmo
  padrão dos botões laterais (tarefas concluídas, diário, entregas), com
  selo de quantidade. A janela lista por urgência tudo que precisa do
  dono — aprovações pendentes, perguntas travando ordem, ordens paradas
  (vigia) e falhas registradas (ex.: depósito na caixa que falhou) —
  derivado do estado real já existente, sem inventar itens. Clicar num
  item leva direto à decisão/agente; item resolvido sai sozinho; lista
  vazia mostra "tudo certo por aqui".
- **Ação atual na mesa**: plaquinha/balão sobre a mesa **só** quando há
  passo real registrado no diário da ordem em andamento (ícone + passo;
  arquivo envolvido como folhinha na mesa). Agente ocioso não mostra
  nada (só as animações de conversa/café/passeio); terminou, a
  plaquinha some. Nunca inventar ação nem texto de preenchimento; troca
  sem piscar nem remontar a cena.
- **Caixa de entregas: Ver grande + Baixar de verdade**
  (`docs/delivery-box.md`): link simples para o arquivo guardado pode
  ser ignorado no PC e recusado no celular. O "Abrir" vira
  **"👁 Ver grande"**: imagem em tela cheia dentro do próprio
  escritório (miniatura também abre; vídeo/áudio com player; fecha no
  X, Esc ou clique fora) — sem inventar rota para galeria externa que
  a plataforma não oferece. O **Baixar** busca o arquivo e força o
  download com o nome certo, com aviso na tela se falhar — nunca botão
  mudo; caminho alternativo do celular mantido como reserva.

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Caixa de entregas, luar visível e novo plano de iluminação (genérico)

- **Caixa de entregas 📦** (`docs/delivery-box.md`): botão junto a
  tarefas/diário com selo de entregas novas; janela com hoje +
  histórico, miniatura/player/ícone, agente e ordem de origem,
  abrir/baixar direto e excluir com confirmação. A equipe deposita
  cada arquivo gerado na caixa **antes de concluir a ordem** (título
  curto, nome original, agente, ordem, arquivo; ~10 MB por arquivo) e
  a resposta aponta para a caixa — nunca "está na conversa" nem
  galeria. Depósito que falhar vira referência indisponível avisada na
  resposta, nunca entrega fingida. Motivo: a tarefa da equipe nem
  sempre consegue postar/anexar na conversa; a caixa entrega dentro do
  próprio escritório, sem vigia/gatilho, e pode ser retirada se o dono
  não gostar. Isto **substitui** a regra anterior de anexar o arquivo
  gerado na conversa do escritório.
- **Luar visível de verdade**: feixes da lua com presença comparável à
  dos raios de sol (ex.: alpha ~0,42, cor prata-azulada mais clara,
  feixes mais longos) e pintados **acima** do véu azul da noite e da
  luz quente interna — alpha fraco (ex.: 0,15) enterrado sob o véu
  some na tela. Perto das janelas, o luar manda.
- **Novo plano de iluminação noturna, sem luminárias de chão**
  (testadas e rejeitadas em uso): à noite, banho quente de teto,
  brilho quentinho nas mesas de quem está trabalhando e pendente sobre
  a mesinha da cozinha — tudo sem apagar os raios da lua nas janelas.
  De dia, presença discreta.

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Telefone para ordens fora do balcão e entrega com arquivo (genérico)

- **Telefone do chefe toca para ordem nascida fora do balcão da tela**:
  ordem vinda da conversa ligada ao balcão (ou de outra porta registrada
  da instalação) toca o telefone do assistente-chefe igual à ordem do
  balcão — luz e ondinhas até ele voltar/sentar e atender, balão de
  atendimento, e depois ele liga para o especialista responsável, que
  atende e responde. Registro no diário sozinho não substitui o toque.
- **Ligação de volta ao concluir ou cancelar** também vale para essas
  ordens, com o mesmo cuidado visual e sem remontar a cena.
- **Anti-duplicação do toque**: cada ordem/evento toca uma única vez;
  atualização de dados, nova leitura do painel ou recarregar a tela não
  fazem o telefone tocar de novo. Ordem aguardando na fila não toca até
  ser promovida — promovida, toca como ordem nova.
- **Entrega refinada do balcão com chat**: quando o pedido gera arquivo
  (imagem, documento ou outro), o arquivo é **anexado de verdade na
  conversa do escritório**. Texto de resposta na ordem/painel, sozinho,
  não conta como entrega do arquivo; só concluir como entregue depois
  do anexo confirmado na conversa.

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Chat ligado ao balcão e refinamentos de uso (genérico)

- **Chat ligado ao balcão de ordens**: o escritório nasce com uma
  conversa dedicada; pedido no chat, com ou sem anexo, cai na fila de
  produção seguindo as regras do escritório (roteamento, fila por
  agente, diário, etapas reais, aprovações, vigia) e o resultado/arquivo
  é entregue na conversa, sem duplicar ordem do balcão
  (`docs/chat-order-desk.md`).
- **Sem piscada**: troca de etapa da ordem e botão de atualizar das TVs
  atualizam só o elemento que mudou, sem remontar a cena nem reiniciar
  animações.
- **Animação do café com cafeteira**: espera em frente à máquina com
  balão de onomatopeia e fumacinha, xícara na mão e só depois ir tomar;
  um por vez na cafeteira, sem empilhar.
- **Vigia que verifica e age a cada 5 minutos**: ordem há ~5 minutos sem
  sinal de trabalho acende a luz vermelha no telefone do chefe, entra no
  diário e aciona o chefe para retomar e avisar o dono.
- **TVs de hora em hora em silêncio**: só os números mudam, sem avisos
  em chats externos; botão manual mantido.

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Atualização a partir do uso real (genérica)

- Cozinha reorganizada sem móveis empilhados; vasos de planta
  encostados nas paredes; luar azul-prateado nas janelas à noite.
- Fila por agente (FIFO, um por vez, promoção automática), barra de
  progresso por etapa real e vigia de ordem parada com luz vermelha.
- Modo manutenção fail-open, só com obra realmente começada.
- TVs com atualização automática silenciosa em intervalo configurável
  (ex.: de hora em hora) + botão manual.
- Cadeia de aprovação passo a passo, marcador de aprovação sobre o
  agente, roteamento por palavras inteiras e campo de ordem longo com
  contador (sem truncar em silêncio).
- Interface sem tremida: dados sem remontar a cena, históricos
  laterais e limpeza de exibição à meia-noite mantendo os registros.

Todos os itens são genéricos: nenhum nome, número, rotina ou dado real
de nenhuma instalação faz parte desta atualização.
