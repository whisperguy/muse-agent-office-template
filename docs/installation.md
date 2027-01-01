# Instalação guiada — novo fluxo

A instalação começa quando o usuário pede ao **seu próprio MUSE** para
procurar/ver este repositório e começar o processo a partir dele (o
README traz o texto pronto para copiar e colar). O repositório é
**referência**; quem manda é o usuário daquele MUSE. Se o modelo
conflitar com um pedido do usuário, vale o pedido do usuário — e o
assistente avisa do conflito em vez de obedecer ao repositório em
silêncio. Nenhuma etapa abaixo cria, apaga, publica ou conecta conta
sem a aprovação indicada; ação sensível continua pelo cartão oficial
de aprovação da plataforma.

## 0) Descoberta pelo repositório

- O usuário mostra o repositório ao seu MUSE (link ou pedido de busca)
  e pede para começar a partir dele.
- O assistente lê o README e este documento e confirma que entendeu o
  fluxo. **Nada é criado nesta etapa.**

## 1) Inventário do que já existe

Antes de propor qualquer coisa, o assistente levanta o que a conta já
tem, para **não duplicar nem sobrescrever**:

- nome (e avatar, se houver) do assistente-chefe;
- conversas existentes que possam servir de conversa do escritório;
- rotinas/agendamentos já ativos (avisos, monitoramentos, lembretes);
- monitoramentos já existentes (uso do plano, espaço) e suas fontes;
- skills já aprendidas/instaladas e onde estão guardadas;
- escritório anterior ou parcial, se já houver um.

O inventário é só leitura. Item que já existe é candidato a
**reaproveitar**, nunca a recriar por cima.

## 2) Plano de instalação aprovado antes de construir

Com o inventário em mãos, o assistente apresenta o plano e **espera a
aprovação do usuário antes de construir qualquer coisa**. O plano diz,
em linguagem simples:

- o que será **criado** (escritório, conversa ligada, agentes, TVs…);
- o que será **reaproveitado** do inventário (nome, conversa, rotina,
  monitoramento ou skill que já existe);
- o que fica **desligado** por padrão (módulos opcionais, rotinas e
  vigia não aprovados);
- o **consumo estimado** (rotinas que rodam sozinhas, frequência das
  TVs e da vigia, custo aproximado de uso) — estimativa rotulada como
  estimativa, nunca número inventado como se fosse medido.

Sem plano aprovado, não há construção. Mudança relevante no meio do
caminho volta para aprovação.

## 3) Perguntas mínimas, com padrão inteligente

Só perguntar o que **não dá para descobrir** no inventário — ver
`template/setup-questions.md`. Cada pergunta já vem com um padrão
sensato ("se não responder, uso X"), para a instalação não travar em
questionário longo. Os nomes dos dois agentes de monitoramento
continuam **sorteados** na instalação
(`scripts/draw-monitor-names.js`), gerando as placas `[Nome] - Uso` e
`[Nome] - Espaço`; nenhum nome fixo de monitoramento existe no modelo,
e o usuário pode trocar depois.

## 4) Instalação em etapas, com estado gravado e retomada

Instalar em etapas, **gravando o estado de cada uma** (o que já foi
feito, com que nomes/ids), para que uma interrupção possa ser
**retomada sem duplicar** o que já existe:

1. **Núcleo** — o escritório em si: layout, equipe com papéis
   genéricos, diário, fila de aprovação e estante de skills.
2. **Conversa + telefones + fila** — conversa ligada ao balcão de
   ordens (`docs/chat-order-desk.md`), telefone do chefe tocando para
   ordem do balcão e do chat (atende sentado, liga para o especialista,
   ligação de volta ao concluir/cancelar, sem toque duplicado), fila
   por agente com promoção automática e barra de progresso por etapa
   real.
3. **Caixa de entregas + atenção + plaquinha** — caixa de entregas 📦
   (`docs/delivery-box.md`), fila de atenção ⚠️ e plaquinha de ação
   atual na mesa só com passo real do diário
   (`docs/attention-queue.md`).
4. **TVs nas fontes reais** — TVs de uso e de espaço ligadas às fontes
   **da própria pessoa**, conectadas fora deste repositório; número
   fictício de exemplo nunca é apresentado como dado real. Sem fonte
   disponível, a TV mostra "sem fonte" em vez de inventar número.
5. **Rotinas e vigia só aprovados** — avisos periódicos, atualização
   das TVs e vigia de ordem parada só entram se estavam no plano
   aprovado, com a frequência combinada. Módulo opcional não aprovado
   fica desligado.

Retomada: ao voltar, o assistente relê o estado gravado e o inventário
atualizado, confere o que já existe e continua da etapa seguinte —
nunca recria conversa, rotina ou agente que já foi criado.

## 5) Teste de aceitação por etapa

Cada etapa só é dada como pronta depois de testada, com resultado
registrado (não "deve funcionar"):

- núcleo: escritório abre em PC e celular, sem tela preta nem piscada;
- conversa/telefones/fila: pedido fictício no chat e no balcão toca o
  telefone, cai na fila do especialista certo e volta com resposta;
- caixa/atenção/plaquinha: ordem fictícia que **gera arquivo** deposita
  na caixa de entregas e o dono consegue **abrir (ver grande) e baixar
  no PC e no celular**; item de atenção aparece e some ao resolver;
  plaquinha só aparece com passo real registrado;
- TVs: números batem com a fonte real (ou "sem fonte" honesto);
- rotinas/vigia: só as aprovadas estão ativas, na frequência combinada;
  vigia age sobre ordem parada de teste.

Falhou um teste: corrige ou desliga o módulo e avisa — nunca entrega
como pronto o que não passou.

## 6) Entrega

Ao terminar, o assistente entrega um resumo com:

- **versão registrada em manifesto** (qual versão do modelo foi
  instalada, data e etapas concluídas), guardado junto da instalação
  para as atualizações futuras compararem;
- **rotinas ativas** e suas frequências;
- **consumo estimado** do conjunto ligado;
- **como desligar cada módulo** (rotinas, vigia, TVs, módulos
  opcionais) sem apagar o escritório nem os dados.

## 7) Atualizações futuras por lista de diferenças

Quando o modelo ganhar novidade, a atualização **não** reinstala do
zero:

1. o assistente compara a versão do manifesto com a nova e apresenta
   a **lista de diferenças** (o que entra, o que muda, o que sai);
2. só aplica **com aprovação** do usuário, item a item se ele quiser;
3. preserva **nomes, equipe, conversas, rotinas e dados** já
   existentes — novidade do modelo nunca sobrescreve escolha do dono;
4. testa o que mudou (aceitação da etapa afetada) e atualiza o
   manifesto com a nova versão.

## Privacidade durante a instalação

Antes de criar, enviar ou publicar qualquer arquivo, revise
`docs/privacy-checklist.md` e rode `scripts/privacy-check.js`. Nenhum
dado real da instalação (nome, conversa, rotina, número, foto) volta
para o repositório do modelo: ele guarda só dados fictícios rotulados
como exemplo.
