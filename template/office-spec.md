# Especificação genérica do escritório

Aplique esta especificação no assistente de quem instalar:

- Escritório virtual em pixel art, visão de cima, salas genéricas:
  sala do assistente-chefe, sala de monitoramento com 2 TVs, balcão de
  ordens, estante de skills, fila de aprovação, telefones nas mesas,
  iluminação por horário, cafezinho, conversas de agentes ociosos e
  gato opcional.
- Equipe com papéis genéricos configuráveis (ver `agent-roles.md`).
- TVs atualizam de hora em hora (intervalo configurável) em silêncio,
  sem avisos externos, + botão **Atualizar TVs** com **animação de
  carregamento** enquanto atualiza, sem frase de status "TVs
  atualizadas" e sem fazer a cena piscar; mostram apenas dados da
  própria instalação, conectados fora do repositório do modelo.
- Barra do topo do frame: selo de versão alinhado ao canto superior
  esquerdo e relógio alinhado ao canto superior direito.
- O escritório nasce com uma conversa ligada ao balcão de ordens:
  pedido no chat (com ou sem anexo) cai na fila de produção seguindo
  as regras do escritório, o resultado volta na conversa e arquivo
  gerado vai para a caixa de entregas 📦 (ver `docs/chat-order-desk.md`
  e `docs/delivery-box.md`).
- Telefone para ordem nascida fora do balcão da tela: ordem vinda do
  chat toca o telefone do assistente-chefe igual à do balcão (luz e
  ondinhas até ele voltar/sentar e atender, balão de atendimento, depois
  ele liga para o especialista, que atende e responde), com ligação de
  volta ao concluir/cancelar e anti-duplicação (cada ordem/evento toca
  uma vez; atualizar/recarregar não repete; aguardando só toca ao ser
  promovida), sem piscar nem remontar a cena.
- Caixa de entregas 📦: quando o pedido gera arquivo, a equipe deposita
  o arquivo na caixa dentro do escritório antes de concluir (botão com
  selo de novas, hoje + histórico, prévia/player, abrir/baixar/excluir)
  e a resposta aponta para a caixa; texto de resposta sozinho não conta
  como entrega, e depósito falhado é avisado como indisponível, nunca
  fingido (ver `docs/delivery-box.md`).
- Fila de aprovação obrigatória para skill nova, publicação, gasto,
  exclusão e contato com outras pessoas; sensível sempre pelo cartão
  oficial.
- Diário registrando ordens, decisões e desfechos.
- Nenhum dado real de outra instalação pode ser copiado para cá.
- Fila por agente (um pedido por vez, aguardando visível, promoção
  automática), barra de progresso por etapa real (nunca por relógio),
  vigia de ordem parada com luz vermelha no telefone do chefe, status
  dos agentes derivado da fila e modo manutenção fail-open ligado só
  com obra realmente começada (ver `docs/order-desk.md` e
  `docs/maintenance-mode.md`).
- Layout: cozinha sem móveis empilhados, vasos encostados nas paredes,
  luar azul-prateado **visível de verdade** nas janelas à noite (alpha
  comparável ao sol, acima do véu noturno e da luz quente) e plano de
  iluminação noturna quente **sem luminárias de chão** (banho de teto,
  brilho nas mesas de quem trabalha, pendente na mesinha da cozinha,
  sem apagar os feixes da lua),
  dados novos sem remontar a cena (sem tremida — inclusive troca de
  etapa da ordem e botão das TVs), animação do café com cafeteira
  (espera em frente à máquina, balão de onomatopeia, fumacinha, xícara
  na mão e só depois ir tomar; um por vez na cafeteira).
- Vigia de ordem parada verifica **e age** a cada 5 minutos: ordem há
  ~5 minutos sem sinal de trabalho acende a luz vermelha no telefone do
  chefe, entra no diário e aciona o chefe para retomar e avisar o dono.
- Aprovação em cadeia passo a passo para ordens grandes, com escolhas
  travadas antes de delegar e marcador visual sobre o agente responsável.

- Fila de atenção ⚠️: botão lateral com selo, janela por urgência
  (aprovações, perguntas travando ordem, ordens paradas, falhas)
  derivada do estado real; clicar leva à decisão/agente, resolvido sai
  sozinho, vazia mostra "tudo certo por aqui" (ver
  `docs/attention-queue.md`).
- Ação atual na mesa: plaquinha (ícone + passo, arquivo como folhinha)
  só com passo real registrado no diário da ordem em andamento; ocioso
  não mostra nada, terminou some, nunca inventar, sem piscar.
- Caixa de entregas abre/baixa de verdade: "👁 Ver grande" em tela
  cheia dentro do escritório (miniatura também; vídeo/áudio com player;
  X/Esc/clique fora fecha), sem inventar rota para galeria externa;
  Baixar busca o arquivo, força download com nome certo e avisa na
  tela se falhar — nunca botão mudo (ver `docs/delivery-box.md`).

- Elevador com ascensorista e andares (v1.1-beta): silhueta mínima na
  parede lateral (vão escuro, fresta dourada, luz do painel, andar
  projetado como luz no chão), NPC ascensorista clicável (não é
  agente, nome definido na instalação) e menu de andares; pedir andar
  novo exige descrição do foco pelo dono e aprovação na fila antes de
  qualquer obra. Chefe no térreo, representante robótico por andar,
  pet pequeno por andar, TVs no principal, manutenção por andar e
  fila de aprovação única com etiqueta do andar (ver
  `docs/elevator-and-floors.md`). Instalação pela v1.1-beta já nasce
  com elevador e térreo como único andar; da v1.0, só por lista de
  diferenças aprovada.

## Fluxo de instalação (obrigatório ao aplicar o modelo)

Detalhe em `docs/installation.md`. Quem manda é o usuário do MUSE que
instala; o repositório é só referência — conflito entre modelo e
pedido do usuário se resolve a favor do usuário, com aviso.

0. **Descoberta pelo repositório**: a instalação começa quando o
   usuário pede ao seu próprio MUSE para procurar/ver o repositório
   do modelo (texto pronto no README) e começar a partir dele. Nada é
   criado nessa etapa.
1. **Inventário antes de propor**: nome do assistente, conversas,
   rotinas, monitoramentos e skills que já existem na conta — só
   leitura, sem duplicar nem sobrescrever; o que já existe é candidato
   a reaproveitar.
2. **Plano aprovado antes de construir**: o que cria, o que
   reaproveita, o que fica desligado e o consumo estimado (rotulado
   como estimativa). Sem aprovação, não constrói.
3. **Perguntas mínimas com padrão inteligente**: só o que não dá para
   descobrir no inventário (`setup-questions.md`); nomes dos monitores
   continuam sorteados na instalação.
4. **Etapas com estado gravado e retomada sem duplicar**: núcleo →
   conversa + telefones + fila → caixa de entregas + atenção +
   plaquinha → TVs nas fontes reais da própria pessoa (sem fonte =
   "sem fonte", nunca número inventado) → rotinas e vigia **só se
   aprovados**. Interrompeu, retoma do estado gravado conferindo o
   que já existe.
5. **Teste de aceitação por etapa**, incluindo arquivo gerado
   depositado na caixa de entregas e aberto/baixado no PC e no
   celular. Etapa que falhou não é entregue como pronta.
6. **Entrega com manifesto**: versão do modelo instalada registrada,
   rotinas ativas, consumo estimado e como desligar cada módulo sem
   apagar escritório nem dados.
7. **Atualizações futuras por lista de diferenças**, só com aprovação,
   preservando nomes, equipe, conversas, rotinas e dados existentes;
   manifesto atualizado ao final.
