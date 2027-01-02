# Layout do escritório

Visão de cima (top-down), salas genéricas ligadas por corredores:

- **Sala do assistente-chefe** — mesa principal, telefone e quadro de
  status da equipe.
- **Sala de monitoramento** — 2 TVs na parede: uso do plano e espaço
  livre (ver `monitoring-tvs.md`).
- **Balcão de ordens** — onde o dono deixa pedidos; cada ordem é
  roteada para o agente certo (ver `order-desk.md`).
- **Estante de skills** — prateleiras com os manuais aprendidos pela
  equipe (ver `skills-bookshelf.md`).
- **Fila de aprovação** — quadro com itens aguardando decisão do dono:
  aprovar, recusar ou escolher uma opção (ver `approval-queue.md`).
- **Telefones nas mesas** — ordem de qualquer porta (balcão da tela ou
  conversa ligada a ele) toca o telefone do chefe com luz e ondinhas até
  ele voltar/sentar e atender; depois ele liga para o especialista, que
  atende e responde. Ligação de retorno ao concluir ou cancelar. Cada
  ordem/evento toca uma única vez (recarregar/atualizar não repete o
  toque; aguardando na fila só toca ao ser promovida), sem remontar a
  cena (detalhes em `order-desk.md` e `chat-order-desk.md`).
- **Iluminação por horário** — o escritório clareia/escurece conforme a
  hora local configurada na instalação (luar visível + plano noturno
  quente sem luminárias de chão, nas regras abaixo).
- **Caixa de entregas 📦** — botão junto a tarefas/diário com selo de
  entregas novas; arquivo gerado por ordem é depositado nela pela
  equipe antes de concluir, com prévia/player e abrir/baixar direto
  (ver `delivery-box.md`).
- **Cafezinho** — cozinha/cantinho com cafeteira na bancada; agentes
  ociosos podem conversar entre si com falas genéricas (animação do
  café abaixo).
- **Gato opcional** — mascote decorativo que passeia pelas salas; pode
  ser desligado na instalação.

Nenhuma sala, móvel ou fala deve conter dados reais: tudo é genérico ou
vem da configuração da própria instalação.

## Regras de layout aprendidas em uso

- **Cozinha sem empilhamento** — cada móvel na sua zona (lixeira num
  canto, bebedouro/máquina na parede do fundo, mesinha livre no meio,
  bancada e geladeira com folga). Se apertar, ampliar um pouco a
  cozinha ou reduzir os móveis; nunca empilhar.
- **Vasos encostados nas paredes** — todo vaso de planta com a borda
  rente a uma parede de verdade (externa, divisória ou meia-parede),
  nenhum perdido no meio ou em corredor, sem bloquear passagens,
  mesas nem móveis. Se esbarrar, deslizar ao longo da mesma parede.
- **Luar nas janelas, visível de verdade** — à noite os feixes da lua
  têm presença comparável à dos raios de sol do dia (ex.: alpha ~0,42,
  cor prata-azulada clara, feixes longos), com halo azulado na lua, e
  são pintados **acima** do véu azul da noite e da luz quente interna.
  Alpha fraco (ex.: 0,15) enterrado sob o véu some na tela — conferir à
  noite de verdade, não só no código. Perto das janelas o luar manda;
  transições de anoitecer/amanhecer suaves, sem salto de cor.
- **Plano de iluminação noturna, sem luminárias de chão** (testadas e
  rejeitadas em uso) — à noite o escritório clareia com banho quente de
  teto, brilho quentinho nas mesas de quem está trabalhando e pendente
  sobre a mesinha da cozinha, sem apagar os raios da lua nas janelas.
  De dia, presença discreta do mesmo plano.
- **Interface** — botões laterais abrem tarefas concluídas e diário em
  janelas flutuantes; avisos de conclusão ficam poucos minutos em
  destaque (com limite de acúmulo) e depois vão para o histórico;
  concluídas e canceladas somem da exibição à meia-noite local (o
  registro é mantido).
- **Barra do topo do frame** — selo de versão alinhado ao **canto
  superior esquerdo** do frame do escritório e relógio alinhado ao
  **canto superior direito**. Sem frase de status do tipo "TVs
  atualizadas" na barra: o botão **Atualizar TVs** continua lá e,
  enquanto a atualização roda, mostra **animação de carregamento**
  no próprio botão (volta ao normal ao terminar, sem piscar a cena).
- **Sem tremida** — dados novos entram sem remontar a cena nem perder
  posições; a iluminação recalcula no máximo 1x/minuto; atualizar a
  barra de progresso, trocar de etapa ou apertar o botão de atualizar
  das TVs não redesenha nem faz piscar o escritório inteiro — só o
  elemento que mudou é atualizado, no lugar.
- **Animação do café** — quem vai tomar café (especialistas e o chefe,
  na raridade configurada; o mascote não toma café) para **em frente à
  cafeteira** da bancada, virado para ela sem atravessar o móvel, e
  espera o café passar (ex.: 2,5–4 segundos). Enquanto passa, a
  cafeteira mostra **balão de onomatopeia** do funcionamento (ex.:
  "glub... glub...", "tssss...", "ploc, ploc..." — é o barulho da
  máquina, não fala do personagem) e **fumacinha** leve subindo (3–4
  nuvenzinhas em loop). Balão e fumaça só com alguém usando a máquina.
  Terminou: a xícara aparece na mão e só então o personagem vai ao lugar
  de tomar, bebe com os balões de fala de sempre (fala só parado, nunca
  andando) e volta à mesa. **Um por vez na cafeteira**: quem chegar com
  ela ocupada espera atrás, sem empilhar nem sobrepor; lugar de tomar
  ocupado usa outro lugar livre. A regra de lotação continua: mais de
  2 na cozinha, o chefe manda voltar ao trabalho. Partículas leves, sem
  piscar nem reiniciar a cena.

- **Fila de atenção e ação atual** — botão ⚠️ ATENÇÃO à esquerda, com
  selo e janela por urgência derivada do estado real (aprovações,
  perguntas travando ordem, ordens paradas, falhas); resolvido some
  sozinho e fila vazia mostra "tudo certo por aqui". Plaquinha de ação
  atual sobre a mesa só com passo real registrado no diário da ordem
  em andamento (ícone + passo, arquivo como folhinha); ocioso não
  mostra nada, terminou some, sem piscar (ver `attention-queue.md`).
- **Caixa que abre/baixa de verdade** — "👁 Ver grande" em tela cheia
  dentro do escritório em vez de link simples que o PC ignora e o
  celular recusa; Baixar busca o arquivo, força o download com o nome
  certo e avisa na tela se falhar (ver `delivery-box.md`).

- **Elevador e andares (v1.1-beta)** — na parede lateral, silhueta
  mínima vista de cima: vão escuro embutido, fresta dourada de luz na
  borda da porta, luzinha do painel de andares e o andar atual
  projetado como luz no chão na frente (ex.: "T"), no modelo das
  janelas e sem roubar mesa/passagem. NPC ascensorista de plantão na
  frente (aparência de agente, uniforme de ascensorista, não é agente
  e não recebe ordens; nome definido na instalação). Clicar nele ou
  na silhueta abre o menu de andares: andares existentes (térreo como
  atual) + "Criar novo andar", cujo pedido — com a descrição do foco
  feita pelo dono — cai na fila de aprovação e só vira obra depois de
  aprovado. Regras completas (chefe no térreo, representante robótico
  por andar, pet por andar, TVs no principal, manutenção por andar,
  fila única com etiqueta) em `elevator-and-floors.md`.
